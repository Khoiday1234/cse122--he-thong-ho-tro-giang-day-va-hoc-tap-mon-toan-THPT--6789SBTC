function slurp(f,   line, out) {
  out = ""
  while ((getline line < f) > 0) out = out line "\n"
  close(f)
  return out
}
NR == 1 {
  print "<!DOCTYPE html>"
  print "<!-- Ban gop tu chua (self-contained), duoc tong hop tu index.html + css/ + js/."
  print "     Source of truth van la index.html, css/style.css, css/responsive.css, js/main.js. -->"
  next
}
/link rel="stylesheet" href="css\/style.css"/ {
  print "  <style>"
  printf "%s", css1
  print "  </style>"
  next
}
/link rel="stylesheet" href="css\/responsive.css"/ {
  print "  <style>"
  printf "%s", css2
  print "  </style>"
  next
}
/<script src="js\/main.js" defer><\/script>/ {
  print "  <script>"
  printf "%s", js
  print "  </script>"
  next
}
{ print }
BEGIN {
  css1 = slurp("css/style.css")
  css2 = slurp("css/responsive.css")
  js = slurp("js/main.js")
}
