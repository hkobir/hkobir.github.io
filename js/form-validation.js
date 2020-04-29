$(document).ready(function(){
    $("#mail").validate({
        rules: {

            email: {
                required: true,
                email: true
            },

            name: {
                required: true,
                minlength: 4
            },

            message: {
                required: true


            }

        },
        messages: {

            email: "Please enter a valid email address",

            name: {
                required: "Please provide your name",
                minlength: "Your name must be at least 4 characters long"
            },
            message: {
                required: "Please provide your message",

            }
        }
    });
});