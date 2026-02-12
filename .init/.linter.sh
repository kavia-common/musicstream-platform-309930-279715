#!/bin/bash
cd /home/kavia/workspace/code-generation/musicstream-platform-309930-279715/music_frontend_web
npm run build
EXIT_CODE=$?
if [ $EXIT_CODE -ne 0 ]; then
   exit 1
fi

