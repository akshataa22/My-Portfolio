#!/bin/sh
# Vercel sets npm_config_cache_dir. npm 11 does not recognize that key and
# warns on every install and build. The supported setting is npm_config_cache.
if [ -n "${npm_config_cache_dir:-}" ]; then
  if [ -z "${npm_config_cache:-}" ]; then
    export npm_config_cache="$npm_config_cache_dir"
  fi
  unset npm_config_cache_dir
fi

exec "$@"
