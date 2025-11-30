$(document).ready(function () {

    function validateParams() {
        let id = $("#idInstance").val().trim();
        let token = $("#ApiTokenInstance").val().trim();
        let chatId = $("#chatId").val().trim();
        let message = $("#message").val().trim();
        let urlFile = $("#urlFile").val().trim();

        $("#getStateInstance, #getSettings").prop("disabled", !(id && token));
        $("#sendMessage").prop("disabled", !(chatId && message && id && token));
        $("#sendFileByUrl").prop("disabled", !(chatId && urlFile && id && token));


    }

    $("#idInstance, #ApiTokenInstance, #chatId, #message, #urlFile").on("input", validateParams);

    $(".api-btn").on("click", function () {

        let id = $("#idInstance").val().trim();
        let token = $("#ApiTokenInstance").val().trim();

        let btnId = this.id;

        $("#apiResult").val("Выполняется запрос: " + btnId + "...");

        if (btnId === "getSettings") {

            $.ajax({
                url: `/getSettings?idInstance=${id}&ApiTokenInstance=${token}`,
                method: "GET",
                success: function (resp) {
                    $("#apiResult").val(JSON.stringify(resp, null, 4));
                },
                error: function (xhr, status, error) {
                    $("#apiResult").val("Ошибка: " + error);
                }
            });
        } else if (btnId === "getStateInstance") {
            
            $.ajax({
                url: `/getStateInstance?idInstance=${id}&ApiTokenInstance=${token}`,
                method: "GET",
                success: function (resp) {
                    $("#apiResult").val(JSON.stringify(resp, null, 4));
                },
                error: function (xhr, status, error) {
                    $("#apiResult").val("Ошибка: " + error);
                }
            });
        } else if (btnId === "sendMessage") {
            let chatId = $("#chatId").val().trim();
            let message = $("#message").val().trim();

            $.ajax({
                url: `/sendMessage?idInstance=${id}&ApiTokenInstance=${token}`,
                method: "POST",
                contentType: "application/json",
                data: JSON.stringify({
                    chatId: chatId + "@c.us",
                    message: message
                }),
                success: function (resp) {
                    $("#apiResult").val(JSON.stringify(resp, null, 4));
                },
                error: function (xhr, status, error) {
                    $("#apiResult").val("Ошибка: " + error);
                }
            });
        } else if (btnId === "sendFileByUrl") {
            let chatId = $("#chatId").val().trim();
            let urlFile = $("#urlFile").val().trim();

            $.ajax({
                url: `/sendFileByUrl?idInstance=${id}&ApiTokenInstance=${token}`,
                method: "POST",
                contentType: "application/json",
                data: JSON.stringify({
                    chatId: chatId + "@c.us",
                    urlFile: urlFile,
                    fileName: urlFile.split('/').pop(),
                }),
                success: function (resp) {
                    $("#apiResult").val(JSON.stringify(resp, null, 4));
                },
                error: function (xhr, status, error) {
                    $("#apiResult").val("Ошибка: " + error);
                }
            });
        }
    });

});
