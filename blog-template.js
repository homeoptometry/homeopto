(function(g){
var esc=function(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')};
var B='https://homeoptometry.com/';
var fmt=function(d){var p=d.split('-');return ['January','February','March','April','May','June','July','August','September','October','November','December'][+p[1]-1]+' '+(+p[2])+', '+p[0]};
var THUMB='<template id="__bundler_thumbnail"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#34e5eb"/><text x="50" y="64" font-family="Poppins,sans-serif" font-size="42" font-weight="700" fill="#fff" text-anchor="middle">HO</text></svg></template>';
var NAV='<div class="hs-util"><div class="hs-wrap"><a href="review.html">Leave a review</a><a href="for-optometrists.html">For ODs →</a></div></div>\n<nav class="hs-nav"><div class="hs-wrap"><a href="/"><img src="images/logo.webp" alt="Home Optometry"></a><div class="hs-links"><a href="/#mission">Mission</a><a href="/#services">Services</a><a href="/#about">About</a><a href="blog.html" class="on">Blog</a><a href="/#faq">FAQ</a><a href="/#appointment" class="hs-cta">Request a visit</a></div></div></nav>';
var FOOT='<footer class="hs-foot"><div class="hs-wrap"><img src="images/logo.webp" alt="Home Optometry"><span>Serving AZ · CA · CO · NY · UT</span><a href="for-optometrists.html">For ODs</a><a href="doc/notice-of-privacy-practices.pdf" target="_blank" rel="noopener">Notice of Privacy Practices</a><span>© '+new Date().getFullYear()+' Community Eye Care, PLLC</span></div></footer>';
function head(title,desc,url,img){return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>'+esc(title)+'</title>\n<meta name="description" content="'+esc(desc)+'">\n<link rel="canonical" href="'+url+'">\n<meta property="og:title" content="'+esc(title)+'">\n<meta property="og:description" content="'+esc(desc)+'">\n<meta property="og:url" content="'+url+'">\n<meta property="og:image" content="'+(img||B+'images/logo.png')+'">\n<link rel="icon" href="images/favicon.ico" type="image/x-icon">\n<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">\n<link rel="stylesheet" href="form.css?v=4">\n<link rel="stylesheet" href="site.css?v=5">\n<link rel="stylesheet" href="blog.css?v=1">\n</head>\n<body id="top">\n'+THUMB+'\n'+NAV+'\n'}
g.hoArticleHTML=function(p,body){
 var url=B+p.slug+'.html',img=p.image?B+'images/'+p.image:'';
 var ld={"@context":"https://schema.org","@type":"BlogPosting","headline":p.title,"datePublished":p.date,"image":img||undefined,"author":{"@type":"Person","name":"Ting Zhang, OD, FAAO"},"publisher":{"@type":"Organization","name":"Home Optometry"},"mainEntityOfPage":url};
 return head(p.title+' | Home Optometry',p.summary,url,img)+
 '<article class="bl-article" data-screen-label="Article">\n<header class="bl-head hs-wrap">\n<a class="bl-back" href="blog.html">← All articles</a>\n<h1>'+esc(p.title)+'</h1>\n<p class="bl-meta"><time datetime="'+p.date+'">'+fmt(p.date)+'</time><span>Ting Zhang, OD, FAAO</span></p>\n</header>\n'+
 (p.image?'<figure class="bl-hero hs-wrap"><img src="images/'+esc(p.image)+'" alt="'+esc(p.alt||'')+'"></figure>\n':'')+
 '<div class="bl-body hs-wrap">\n'+body.trim()+'\n</div>\n'+
 '<aside class="bl-cta hs-wrap"><div><h2>Bring the eye exam home.</h2><p>Concierge-style, on-site eye care for seniors at home and in senior care communities.</p></div><a class="hs-cta" href="/#appointment">Request a visit</a></aside>\n'+
 '<aside class="bl-author hs-wrap"><p class="hs-eyebrow">About the author</p><p>Ting Zhang, OD, FAAO, is the founder of Home Optometry and a U.S. Air Force officer, bringing advanced, compassionate mobile eye care directly to seniors in their homes and communities.</p></aside>\n'+
 '</article>\n<section class="hs-sec alt bl-more-sec"><div class="hs-wrap"><p class="hs-eyebrow">Keep reading</p><div class="hs-blog" id="blog-more" data-current="'+esc(p.slug)+'"></div></div></section>\n'+
 FOOT+'\n<script type="application/ld+json">'+JSON.stringify(ld)+'</script>\n<script src="blog.js"></script>\n<script src="nav.js?v=5"></script>\n</body>\n</html>\n';
};
g.hoBlogIndexHTML=function(){
 return head('Blog | Home Optometry','Articles on senior eye health and mobile eye care from Dr. Ting Zhang of Home Optometry.',B+'blog.html')+
 '<header class="hs-page-hero bl-index-hero" data-screen-label="Blog hero"><div class="hs-wrap"><p class="hs-eyebrow">Optometry blog</p><h1>Notes on senior eye health.</h1><p>Practical guidance for patients, families, and senior care teams from Dr. Ting Zhang.</p></div></header>\n'+
 '<section class="hs-sec" data-screen-label="All articles"><div class="hs-wrap"><div class="hs-blog" id="blog-all"></div></div></section>\n'+FOOT+'\n<script src="blog.js"></script>\n<script src="nav.js?v=5"></script>\n</body>\n</html>\n';
};
g.hoSitemap=function(posts){
 var u=['','for-optometrists.html','essentials.html','case-reports.html','blog.html'].concat(posts.map(function(p){return p.slug+'.html'}));
 var today=new Date().toISOString().slice(0,10);
 return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+u.map(function(x){return '  <url><loc>'+B+x+'</loc><lastmod>'+today+'</lastmod></url>'}).join('\n')+'\n</urlset>\n';
};
g.hoBlogJS=function(posts){
 return '// blog.js: list of articles, newest first. Generated by blog-editor.html.\nwindow.HO_POSTS = '+JSON.stringify(posts,null,1)+';\n'+g.hoBlogRenderer;
};
g.hoBlogRenderer="(function(){\nvar P=(window.HO_POSTS||[]).slice().sort(function(a,b){return a.date<b.date?1:-1});\nvar M=['January','February','March','April','May','June','July','August','September','October','November','December'];\nfunction e(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\"/g,'&quot;')}\nfunction card(p){var d=p.date.split('-');return '<a class=\"hs-post\" href=\"'+e(p.slug)+'.html\">'+(p.image?'<img src=\"images/'+e(p.image)+'\" alt=\"\" loading=\"lazy\">':'')+'<div class=\"hs-post-body\"><time datetime=\"'+p.date+'\">'+M[+d[1]-1]+' '+(+d[2])+', '+d[0]+'</time><h3>'+e(p.title)+'</h3><p>'+e(p.summary)+'</p><span class=\"hs-more\">Read article →</span></div></a>'}\nfunction fill(id,list){var el=document.getElementById(id);if(el&&list.length)el.innerHTML=list.map(card).join('')}\nfill('blog-latest',P.slice(0,3));fill('blog-all',P);\nvar m=document.getElementById('blog-more');if(m){var c=m.getAttribute('data-current');fill('blog-more',P.filter(function(p){return p.slug!==c}).slice(0,3));if(P.length<2)m.closest('section').hidden=true}\nvar a=document.getElementById('blog-all-link');if(a&&P.length<=3)a.hidden=true;\n})();\n";
})(typeof window!=='undefined'?window:this);
