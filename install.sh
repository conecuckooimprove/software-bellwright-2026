#!/bin/sh
set -eu
python -m venv .venv
. .venv/bin/activate
pip install -e .
echo installed software-bellwright-2026
# jwvg-27e8
