module.exports = {
  apps: [
    {
      name: "api-gateway",
      script: "dist/apps/api-gateway/main.js",
      cwd: "/var/www/app",
      instances: 1,          // or "max" for cluster mode
      exec_mode: "fork",     // or "cluster" with instances>1
      watch: false,
      out_file: "/var/www/app/logs/api-gateway-out.log",
      error_file: "/var/www/app/logs/api-gateway-error.log"
    },
    {
      name: "notifications",
      script: "dist/apps/notifications/main.js",
      cwd: "/var/www/app",
      instances: 1,          // or "max" for cluster mode
      exec_mode: "fork",     // or "cluster" with instances>1
      watch: false,
      out_file: "/var/www/app/logs/notifications-out.log",
      error_file: "/var/www/app/logs/notifications-error.log"
    }
  ]
}