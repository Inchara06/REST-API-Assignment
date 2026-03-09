const http = require("http");
const url = require("url");

let students = [
    { id: 1, name: "Rahul", branch: "ISE", year: 2 },
    { id: 2, name: "Ananya", branch: "CSE", year: 3 }
];

const server = http.createServer((req, res) => {

    const parsedUrl = url.parse(req.url, true);
    const method = req.method;
    const path = parsedUrl.pathname;

    // GET all students
    if (method === "GET" && path === "/students") {

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(students));
    }

    // GET student by ID
    else if (method === "GET" && path.startsWith("/students/")) {

        const id = parseInt(path.split("/")[2]);

        const student = students.find(s => s.id === id);

        if (!student) {
            res.writeHead(404);
            res.end(JSON.stringify({ message: "Student not found" }));
        }
        else {
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify(student));
        }
    }

    // POST - Add new student
    else if (method === "POST" && path === "/students") {

        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {

            const data = JSON.parse(body);

            // validation
            if (!data.name || !data.branch || !data.year) {
                res.writeHead(400);
                return res.end(JSON.stringify({ message: "Invalid student data" }));
            }

            const newStudent = {
                id: students.length + 1,
                name: data.name,
                branch: data.branch,
                year: data.year
            };

            students.push(newStudent);

            res.writeHead(201, { "Content-Type": "application/json" });
            res.end(JSON.stringify(newStudent));
        });
    }

    // PUT - Update student
    else if (method === "PUT" && path.startsWith("/students/")) {

        const id = parseInt(path.split("/")[2]);

        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {

            const data = JSON.parse(body);

            const student = students.find(s => s.id === id);

            if (!student) {
                res.writeHead(404);
                return res.end(JSON.stringify({ message: "Student not found" }));
            }

            student.name = data.name || student.name;
            student.branch = data.branch || student.branch;
            student.year = data.year || student.year;

            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify(student));
        });
    }

    // DELETE student
    else if (method === "DELETE" && path.startsWith("/students/")) {

        const id = parseInt(path.split("/")[2]);

        const index = students.findIndex(s => s.id === id);

        if (index === -1) {
            res.writeHead(404);
            return res.end(JSON.stringify({ message: "Student not found" }));
        }

        students.splice(index, 1);

        res.writeHead(200);
        res.end(JSON.stringify({ message: "Student deleted successfully" }));
    }

    // Invalid route
    else {
        res.writeHead(404);
        res.end(JSON.stringify({ message: "Route not found" }));
    }

});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});