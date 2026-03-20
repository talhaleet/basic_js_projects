const express = require("express");
const bodyparser = require("body-parser");
const nodemailer = require("nodemailer");
require("dotenv").config();
const app = express();

app.use(express.static("Files"));
app.use(bodyparser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/Files/index.html");
});

app.post("/", (req, res) => {
  const name = req.body.personName;
  const email = req.body.username;
  const subject = req.body.subject;
  const message = req.body.message;

  var transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "techinvolvers@gmail.com",
      pass: process.env.EMAIL_PASSWORD,
    },
  });

  var mailOptions = {
    from: email,
    to: "techinvolvers@gmail.com",
    subject: "New Contact Form Submission: " + subject,
    text: `You have received a new message from your website contact form.

Here are the details:

Name: ${name}
Email: ${email}
Subject: ${subject}
Message: ${message}

Please respond to the user at the provided email address.`,
  };

  transporter.sendMail(mailOptions, (err, info) => {
    if (err) {
      console.error("Error occurred:", err);
      return res.status(500).send("Failed to send email");
    } else {
     
      return res.status(200).send("Message sent successfully");
    }
  });
});

app.listen(3000, () => {
  console.log("Server started at http://localhost:3000/");
});
