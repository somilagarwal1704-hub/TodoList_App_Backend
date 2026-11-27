# Todo Backend (Node, Express, MongoDB)

REST API for the React Native app in `../Todolist`.

## Run on your local network

1. Configure `MONGO_URI` in `.env` and start MongoDB.
2. Start the API with `npm run dev`.
3. The server binds to `0.0.0.0` by default, accepts CORS requests from any origin, and prints each detected LAN URL at startup. For example, if it prints `http://192.168.1.20:5000`, set the app's `EXPO_PUBLIC_API_URL` to that origin (without `/api/todos`).
4. Keep the phone/computer on the same Wi-Fi and allow inbound TCP traffic on port 5000 in the computer's firewall.

`HOST` and `PORT` can be set in `.env`; use `HOST=0.0.0.0` to accept connections through all network interfaces. The root endpoint at `/` returns an API health response.

## Build configuration

For a preview build tested on the same Wi-Fi, set `EXPO_PUBLIC_API_URL` in the Expo app's build environment to the computer's current LAN origin, such as `http://192.168.1.20:5000`, before building. The phone must remain able to reach that computer and port. A local IP can change when the network changes.

A production build distributed beyond your local network needs the API hosted at a publicly reachable HTTPS URL. Set that URL as `EXPO_PUBLIC_API_URL` in the production build environment. A private LAN address is not reachable from outside that LAN, and Expo hosting the app does not host this API.

## Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| GET | `/api/todos` | List todos (optional `?completed=true|false`) |
| GET | `/api/todos/:id` | Get one todo |
| POST | `/api/todos` | Create `{ "title": "...", "description": "..." }` |
| PUT | `/api/todos/:id` | Update `{ title, description, completed }` |
| PATCH | `/api/todos/:id/toggle` | Toggle completion |
| DELETE | `/api/todos/:id` | Delete todo |
