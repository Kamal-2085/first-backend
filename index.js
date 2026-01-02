require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000
const githubData = {
    "login": "Kamal-2085",
    "id": 224065564,
    "node_id": "U_kgDODVr4HA",
    "avatar_url": "https://avatars.githubusercontent.com/u/224065564?v=4",
    "gravatar_id": "",
    "url": "https://api.github.com/users/Kamal-2085",
    "html_url": "https://github.com/Kamal-2085",
    "followers_url": "https://api.github.com/users/Kamal-2085/followers",
    "following_url": "https://api.github.com/users/Kamal-2085/following{/other_user}",
    "gists_url": "https://api.github.com/users/Kamal-2085/gists{/gist_id}",
    "starred_url": "https://api.github.com/users/Kamal-2085/starred{/owner}{/repo}",
    "subscriptions_url": "https://api.github.com/users/Kamal-2085/subscriptions",
    "organizations_url": "https://api.github.com/users/Kamal-2085/orgs",
    "repos_url": "https://api.github.com/users/Kamal-2085/repos",
    "events_url": "https://api.github.com/users/Kamal-2085/events{/privacy}",
    "received_events_url": "https://api.github.com/users/Kamal-2085/received_events",
    "type": "User",
    "user_view_type": "public",
    "site_admin": false,
    "name": "Kamal Modi",
    "company": null,
    "blog": "",
    "location": null,
    "email": null,
    "hireable": null,
    "bio": null,
    "twitter_username": null,
    "public_repos": 1,
    "public_gists": 0,
    "followers": 0,
    "following": 0,
    "created_at": "2025-08-01T12:12:36Z",
    "updated_at": "2025-08-01T12:13:43Z"
}
app.get('/github',(req,res)=>{
    res.json(githubData)
})
app.get('/', (req, res) => {
    res.send('Hello World!')
})
app.get('/twitter', (req, res) => {
    res.send('This is my twitter handle @modi_kamal')
})
app.get('/login', (req, res) => {
    res.end('<h1>This is the login page</h1>')
})
app.get('/youtube', (req, res) => {
    res.send('<h2>This is my youtube channel</h2>')
})
app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${port}`)
})
