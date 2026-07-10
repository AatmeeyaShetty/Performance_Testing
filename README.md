# Performance Testing
## Simulates 20 Virtual Users (VUs).
- Run in stages to ramp-up 20 users in 10 seconds keep 20 users for more 30 seconds and ramp-down in 20 seconds.
- Sends login requests using valid credentials.
- Verifies:
   - HTTP status code is 200.
   - Login is successful.
 
## Application Used
```
https://quickpizza.grafana.com/
```

## Commands to run the application
```
k6 run login.js
```

