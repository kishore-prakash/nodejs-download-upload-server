# nodejs-download-upload-server
Node.JS simple server to upload and download files on your local network.

Features:
- Upload multiple files or a whole folder at once (button or drag and drop), with per-file and overall progress
- Folder structure is kept on the server; file names with spaces, unicode and special characters are preserved
- Use the Delete button next to a file to permanently remove it after confirmation
- Responsive UI that works on phones, with light and dark themes
- Files are stored in the `download` folder; on startup the server prints its LAN address so other devices can connect

Note: folder picking depends on browser support and is hidden where unavailable (most mobile browsers). Empty folders are not uploaded. Uploading a file with an existing name replaces it.

## 1. Running in terminal

### 1.1 Pre-requisit
**Nothing** No NPM Module dependency, as it is written using pure Node.JS API. Only nodejs should be installed.


### 1.2 How to get the project
Just download zip folder or clone the repo using git command on your system.

### 1.3 Start server with default port 3000
```
node server.js
```

### 1.4 Start server with specific port 4200
```
node server.js 4200
```

### 1.5 Open in browser, show download/upload UI
```
e.g http://localhost:3000
```

## 2. Running with PM2

[PM2](https://pm2.keymetrics.io/) keeps the server running in the background, restarts it if it crashes, and can start it again after a reboot.

### 2.1 Install PM2
```
npm install -g pm2
```

### 2.2 Start server
Uses `ecosystem.config.js` (app name `fileserver`, port 3000):
```
pm2 start ecosystem.config.js
```

To use another port, change `args` in `ecosystem.config.js`, or start without the config file:
```
pm2 start server.js --name fileserver -- 4200
```

### 2.3 Manage server
```
pm2 status
pm2 logs fileserver
pm2 restart fileserver
pm2 stop fileserver
pm2 delete fileserver
```

### 2.4 Start automatically after reboot (optional)
```
pm2 startup
pm2 save
```
`pm2 startup` prints a command to run (it may need `sudo`); run it, then `pm2 save`.

### 2.5 Open in browser, show download/upload UI
```
e.g http://localhost:3000
```

## 3. Running in docker

### 3.1 Build docker image

```
docker build -t fileserver:2.0 .
```

### 3.2 Run by docker container

Execute command in terminal:

```
docker run  -d -v $PWD/file-server:/app/download -p 3000:3000 --restart=always fileserver:2.0
```

or

Execute shell script:
```
chmod +x docker-run.sh
./docker-run.sh
```

Ps: The files will be stored in `$PWD/file-server` in your local disk.

### 3.3 Open in browser, show download/upload UI
```
e.g http://localhost:3000
```
