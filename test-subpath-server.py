from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
class Handler(SimpleHTTPRequestHandler):
 def translate_path(self,path):
  from urllib.parse import urlsplit
  p=urlsplit(path).path
  if not p.startswith('/ikey.com/'):
   return super().translate_path('/__missing__')
  return super().translate_path(p[len('/ikey.com'):])
ThreadingHTTPServer(('127.0.0.1',3010),Handler).serve_forever()
