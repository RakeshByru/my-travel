[1mdiff --git a/package.json b/package.json[m
[1mindex 1e1f56f..4747c44 100644[m
[1m--- a/package.json[m
[1m+++ b/package.json[m
[36m@@ -1,6 +1,4 @@[m
 {[m
[31m-  "homepage": "https://rakeshbyru.github.io/my-travel",[m
[31m-  "name": "my-travel",[m
   "version": "0.1.0",[m
   "private": true,[m
   "dependencies": {[m
[36m@@ -20,12 +18,14 @@[m
   },[m
   "scripts": {[m
     "start": "react-scripts start",[m
[31m-    "predeploy": "npm run build",[m
[31m-    "deploy": "gh-pages -d build",[m
     "build": "react-scripts build",[m
     "test": "react-scripts test",[m
[31m-    "eject": "react-scripts eject"[m
[32m+[m[32m    "eject": "react-scripts eject",[m
[32m+[m[32m    "predeploy": "npm run build",[m
[32m+[m[32m    "deploy": "gh-pages -d build"[m
[32m+[m[41m    [m
   },[m
[32m+[m[41m  [m
   "eslintConfig": {[m
     "extends": [[m
       "react-app",[m
