$(document).ready(function(){
    $("#myForm").validate({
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


    //5bb7fecdff319974e681a4c1c2718e4c-us8
    $('#myForm').submit(function() {
        
        
        // get all the inputs into an array.
        var $inputs = $('#myForm :input');

        // not sure if you wanted this, but I thought I'd add it.
        // get an associative array of just the values.
        var values = {};
        $inputs.each(function() {
            values[this.name] = $(this).val();
        });


        //sending mail

        $.ajax({
            type: "POST",
            url: "https://mandrillapp.com/api/1.0/messages/send.json",
            data: {
                "key": "5bb7fecdff319974e681a4c1c2718e4c-us8",
                "message": {
                    "from_email": values['email'],
                    "to": [
                        {
                            "email": "hkobir@programmer.net",
                            "name": "HKobir",
                            "type": "to"
                        }
                    ],
                    "autotext": "true",
                    "subject": values['subject'],
                    "html": values['message']
                }
            }
        }).done(function(response) {
            console.log(response); // if you're into that sorta thing
            Swal.fire('mail has been sent')
            

        });

        
    });



});