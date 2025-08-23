#!/usr/bin/env python3
"""
Simple HTTP Server for the EHS Audit Management System prototype
"""

import http.server
import socketserver

# Port to listen on
PORT = 8080

# Create the HTTP server
Handler = http.server.SimpleHTTPRequestHandler
httpd = socketserver.TCPServer(("", PORT), Handler)

print(f"Server running at http://localhost:{PORT}/")
print("Press Ctrl+C to stop the server")

# Start the server
httpd.serve_forever()