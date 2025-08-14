const express = require('express');
    const app = express();

    app.get('/', (req, res) => {
      res.send('Hello, CI/CD World!');
    });
        app.get('/new', (req, res) => {
          res.send('Hello, New Endpoint!');
        });
		
    module.exports = app;

    it('should respond to a new endpoint', async () => {
        const response = await request(app).get('/new');
        expect(response.statusCode).toBe(200);
        expect(response.text).toBe('Hello, New Endpoint!');
    });


