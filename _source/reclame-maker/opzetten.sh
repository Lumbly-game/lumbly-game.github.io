#!/bin/bash
# Alleen nodig in een nieuwe omgeving: stemmodel ophalen (de controle met spraakherkenning is dan uit)
cd "$(dirname "$0")"; mkdir -p models werk klaar; cd models
B=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
[ -s m.onnx ] || curl -fL -o m.onnx $B/kokoro-v1.0.int8.onnx; [ -s voices.bin ] || curl -fL -o voices.bin $B/voices-v1.0.bin
[ -x v/bin/python ] || { python3 -m venv v && v/bin/pip install -q kokoro-onnx soundfile numpy; }
