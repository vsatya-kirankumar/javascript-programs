let urls = [
  "https://api.github.com/users/iliakan",
  "https://api.github.com/users/remy",
  "https://api.github.com/users/jeresig",
];

let requests = urls.map(url => fetch(url));
console.log(requests);

Promise.all(requests).then(responses => Promise.all(responses.map(r => r.json())))
.then(users => users.forEach(user => console.log(user)));