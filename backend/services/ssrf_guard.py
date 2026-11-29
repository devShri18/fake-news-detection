import socket
import ipaddress
import urllib.parse
from typing import Tuple
import requests

# Disallowed IP ranges
FORBIDDEN_NETWORKS = [
    ipaddress.ip_network("0.0.0.0/8"),
    ipaddress.ip_network("10.0.0.0/8"),
    ipaddress.ip_network("100.64.0.0/10"),
    ipaddress.ip_network("127.0.0.0/8"),
    ipaddress.ip_network("169.254.0.0/16"),
    ipaddress.ip_network("172.16.0.0/12"),
    ipaddress.ip_network("192.0.0.0/24"),
    ipaddress.ip_network("192.0.2.0/24"),
    ipaddress.ip_network("192.88.99.0/24"),
    ipaddress.ip_network("192.168.0.0/16"),
    ipaddress.ip_network("198.18.0.0/15"),
    ipaddress.ip_network("198.51.100.0/24"),
    ipaddress.ip_network("203.0.113.0/24"),
    ipaddress.ip_network("224.0.0.0/4"),
    ipaddress.ip_network("240.0.0.0/4"),
    ipaddress.ip_network("255.255.255.255/32"),
    # IPv6
    ipaddress.ip_network("::/128"),
    ipaddress.ip_network("::1/128"),
    ipaddress.ip_network("fc00::/7"),
    ipaddress.ip_network("fe80::/10"),
]

MAX_CONTENT_LENGTH = 2 * 1024 * 1024  # 2MB
REQUEST_TIMEOUT_SECONDS = 6


def is_ip_forbidden(ip_str: str) -> bool:
    try:
        ip = ipaddress.ip_address(ip_str)
        if ip.is_loopback or ip.is_private or ip.is_link_local or ip.is_multicast or ip.is_reserved or ip.is_unspecified:
            return True
        for forbidden in FORBIDDEN_NETWORKS:
            if ip in forbidden:
                return True
        return False
    except ValueError:
        return True


def validate_url_safe(url: str) -> Tuple[bool, str]:
    """
    Validates URL scheme, resolves hostname to IP addresses,
    and ensures it doesn't target private or local networks.
    """
    try:
        parsed = urllib.parse.urlparse(url)
    except Exception as e:
        return False, f"Invalid URL structure: {e}"

    if parsed.scheme.lower() not in ("http", "https"):
        return False, "Only HTTP and HTTPS URLs are permitted."

    hostname = parsed.hostname
    if not hostname:
        return False, "URL must contain a valid hostname."

    # Prevent direct loopback/localhost aliases
    lower_host = hostname.lower()
    if lower_host in ("localhost", "127.0.0.1", "::1", "0.0.0.0", "internal", "local"):
        return False, "Access to localhost and internal destinations is prohibited."

    # Resolve hostname
    try:
        addr_info = socket.getaddrinfo(hostname, parsed.port or (443 if parsed.scheme == "https" else 80), proto=socket.IPPROTO_TCP)
    except socket.gaierror:
        return False, "Failed to resolve domain name."

    if not addr_info:
        return False, "No IP address found for host."

    for item in addr_info:
        sockaddr = item[4]
        ip_addr = sockaddr[0]
        if is_ip_forbidden(ip_addr):
            return False, f"URL resolves to restricted or private IP address ({ip_addr})."

    return True, "URL is safe"


def safe_fetch_url(url: str) -> Tuple[bool, str, str]:
    """
    Safely fetches a web page avoiding SSRF vulnerabilities,
    checking redirects and enforcing size limits.
    Returns: (success, content_or_error, status_msg)
    """
    is_safe, msg = validate_url_safe(url)
    if not is_safe:
        return False, msg, "Security Validation Failed"

    session = requests.Session()
    # Enforce safe custom user-agent
    headers = {
        "User-Agent": "FakeNewsDetectorBot/1.0 (+https://github.com/fake-news-detector/demo-crawler; Mozilla/5.0)"
    }

    current_url = url
    max_redirects = 3
    redirect_count = 0

    try:
        while redirect_count <= max_redirects:
            # Check current URL security before every hop
            valid, reason = validate_url_safe(current_url)
            if not valid:
                return False, f"Redirect to unsafe destination blocked: {reason}", "SSRF Blocked"

            response = session.get(
                current_url,
                headers=headers,
                timeout=REQUEST_TIMEOUT_SECONDS,
                allow_redirects=False,
                stream=True
            )

            # Check if redirect
            if response.status_code in (301, 302, 303, 307, 308):
                location = response.headers.get("Location")
                if not location:
                    return False, "Redirect with missing Location header.", "Redirect Error"
                current_url = urllib.parse.urljoin(current_url, location)
                redirect_count += 1
                continue

            if response.status_code != 200:
                return False, f"Server responded with HTTP {response.status_code}.", "HTTP Error"

            # Check content length header if present
            cl = response.headers.get("Content-Length")
            if cl and int(cl) > MAX_CONTENT_LENGTH:
                return False, "Article exceeds maximum download size of 2 MB.", "Size Limit Exceeded"

            # Read content up to max size
            content_chunks = []
            bytes_read = 0
            for chunk in response.iter_content(chunk_size=8192):
                bytes_read += len(chunk)
                if bytes_read > MAX_CONTENT_LENGTH:
                    return False, "Article exceeds maximum download size of 2 MB.", "Size Limit Exceeded"
                content_chunks.append(chunk)

            raw_bytes = b"".join(content_chunks)
            # Detect encoding or fallback to utf-8
            encoding = response.encoding or "utf-8"
            try:
                html_text = raw_bytes.decode(encoding, errors="replace")
            except Exception:
                html_text = raw_bytes.decode("utf-8", errors="replace")

            return True, html_text, "Success"

        return False, "Exceeded maximum allowed redirects (3).", "Too Many Redirects"

    except requests.exceptions.Timeout:
        return False, "Request timed out while connecting to the news website.", "Timeout"
    except requests.exceptions.RequestException as e:
        return False, f"Failed to fetch content: {str(e)}", "Network Error"

