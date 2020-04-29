<?php

$to = 'hkobir@programmer.net.com';
$firstname = $_POST["name"];
$email= $_POST["email"];
$text= $_POST["message"];
$subj = $_POST["subject"];









$headers = 'MIME-Version: 1.0' . "\r\n";
$headers .= "From: " . $email . "\r\n"; // Sender's E-mail
$headers .= 'Content-type: text/html; charset=iso-8859-1' . "\r\n";






//plaintext

$message ='<table style="width:100%">
        <tr>
            <td>'.$firstname.'</td>
        </tr>
        <tr><td>Email: '.$email.'</td></tr>
        <tr><td>Text: '.$text.'</td></tr>

    </table><br><br>';







if (mail($to,$subj,$message, $headers))
{

    echo "Content has been sent!<br>";

}
else{
    echo "Faild to sent message!<br>";

}





?>
