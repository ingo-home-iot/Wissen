"""Run with ``python -m wissen``."""

import logging
import os

import uvicorn

from .app import create_app


def main() -> None:
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")
    uvicorn.run(
        create_app(),
        host=os.environ.get("WISSEN_HOST", "0.0.0.0"),
        port=int(os.environ.get("WISSEN_PORT", "8000")),
        proxy_headers=False,      # done in the app itself, only for trusted proxies (see create_app)
        timeout_graceful_shutdown=3,  # open event streams (/api/events) must not hold up a restart
    )


if __name__ == "__main__":
    main()
