{\rtf1\ansi\ansicpg1252\cocoartf2761
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 const http = require('http');\
const fs = require('fs');\
const path = require('path');\
const PORT = process.env.PORT || 3000;\
\
http.createServer((req, res) => \{\
  const file = path.join(__dirname, 'index.html');\
  res.writeHead(200, \{ 'Content-Type': 'text/html' \});\
  fs.createReadStream(file).pipe(res);\
\}).listen(PORT, () => console.log('Running on port ' + PORT));}