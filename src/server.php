
<?php
$data = json_decode(file_get_contents("php://input"));

$name = $data->name;
$email = $data->email;
$phone = $data->phone;
$subject = $data->subject;
$message = $data->message;

$to = "narikelastipendaryfpschool@gmail.com";
$headers = "From: $email";

$body = "Name: $name\nEmail: $email\nPhone: $phone\nMessage: $message";

if(mail($to, $subject, $body, $headers)){
    echo json_encode(["status" => "success"]);
} else {
    echo json_encode(["status" => "error"]);
}
?>