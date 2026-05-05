require("dotenv").config(); // Load .env file (ignored in Docker where vars are set directly)

const http = require("http");
const fs = require("fs");
const path = require("path");
const querystring = require("querystring");
const mysql = require("mysql2");

const port = 5000;

// Database configuration via environment variables (set in .env / docker-compose)
const requiredEnvVars = ["DB_HOST", "DB_USER", "DB_PASSWORD", "DB_NAME"];
const missing = requiredEnvVars.filter(v => !process.env[v]);
if (missing.length > 0) {
    console.error(`Variables d'environnement manquantes : ${missing.join(", ")}`);
    process.exit(1);
}

const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
};

let db;

function connectWithRetry(retries = 10, delay = 3000) {
    db = mysql.createConnection(dbConfig);

    db.connect((err) => {
        if (err) {
            console.error(`Erreur connexion MySQL : ${err.message}`);
            if (retries > 0) {
                console.log(`Nouvelle tentative dans ${delay / 1000}s... (${retries} restantes)`);
                setTimeout(() => connectWithRetry(retries - 1, delay), delay);
            } else {
                console.error("Impossible de se connecter à MySQL après plusieurs tentatives.");
                process.exit(1);
            }
            return;
        }
        console.log("Connecté à MySQL !");
    });

    db.on('error', (err) => {
        console.error("Erreur MySQL :", err.message);
        if (err.code === 'PROTOCOL_CONNECTION_LOST') {
            console.log("Reconnexion à MySQL...");
            connectWithRetry(retries, delay);
        }
    });
}

connectWithRetry();

const server = http.createServer((req, res) => {
    const parsedUrl = new URL(req.url, `http://localhost:${port}`);
    const pathname = parsedUrl.pathname;


    if (req.method === "POST" && (pathname === "/join" || pathname === "/join.html")) {
        let body = "";

        req.on("data", chunk => {
            body += chunk.toString();
        });

        req.on("end", () => {
            const formData = querystring.parse(body);

            console.log("====================================");
            console.log("DONNÉES DU FORMULAIRE REÇUES :");
            console.log(formData);
            console.log("====================================");


            const sql = "INSERT INTO members (fullName, email, phone) VALUES (?, ?, ?)";
            const values = [formData.fullName, formData.email, formData.phone || null];

            db.query(sql, values, (err, result) => {
                if (err) {
                    console.error("❌ Erreur insertion MySQL :", err.message);
                    res.writeHead(500, { "Content-Type": "text/html; charset=utf-8" });
                    res.end("<h1>Erreur serveur</h1>");
                    return;
                }

                console.log("Membre inséré, ID :", result.insertId);

                res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
                res.end(`
                    <div style="text-align:center; font-family:sans-serif; margin-top:50px;">
                        <h1 style="color:#8c2f39;">Félicitations !</h1>
                        <p>Vos informations (<b>${formData.fullName}</b>) ont été bien enregistrées !</p>
                        <a href="/" style="color:#c88a42; text-decoration:none;">Retour à l'accueil</a>
                    </div>
                `);
            });
        });
        return;
    }

    let filePath = "";
    let contentType = "text/html";

    if (pathname === "/" || pathname === "/index.html") {
        filePath = path.join(__dirname, "HTML", "index.html");
    }
    else if (pathname === "/join" || pathname === "/join.html") {
        filePath = path.join(__dirname, "HTML", "join.html");
    }
    else if (pathname.endsWith(".css")) {
        filePath = path.join(__dirname, "CSS", path.basename(pathname));
        contentType = "text/css";
    }
    else if (pathname.endsWith(".js")) {
        filePath = path.join(__dirname, "JAVASCRIPT", path.basename(pathname));
        contentType = "application/javascript";
    }
    else if (pathname.match(/\.(jpg|jpeg|png|gif)$/)) {
        filePath = path.join(__dirname, "images", path.basename(pathname));
        contentType = "image/jpeg";
    }
    else {
        res.writeHead(404);
        res.end("Page not found : " + pathname);
        return;
    }

    fs.readFile(filePath, (err, data) => {
        if (err) {
            console.error("Erreur lecture fichier :", filePath);
            res.writeHead(404);
            res.end("Fichier introuvable.");
        } else {
            res.writeHead(200, { "Content-Type": contentType });
            res.end(data);
        }
    });
});

server.listen(port, () => {
    console.log(`Serveur lancé !
Testez l'affichage : http://localhost:${port}
Testez le formulaire : http://localhost:${port}/join`);
});