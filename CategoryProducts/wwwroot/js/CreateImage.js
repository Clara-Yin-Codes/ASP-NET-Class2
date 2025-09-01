function preview(inputType) {
    if (inputType.files && inputType.files[0]) {
        var file = inputType.files[0]; // 以單一檔案為例子，只抓第一個檔案
        var allowTypes = "image.*";
        if (file.type.match(allowTypes)) {
            $(".btn").prop("disabled", false);
            var reader = new FileReader();
            reader.onload = function (e) {
                $("#Picture").prev().attr("src", e.target.result);
                $("#Picture").prev().attr("title", file.name);
                // inputType.previousSibling.src = e.target.result;
                // inputType.previousSibling.title = file.name;
            };
            reader.readAsDataURL(file);
        } else {
            // alert("不允許的檔案上傳類型!");
            $(".btn").prop("disabled", true);
            inputType.value = "";
            $("#Picture").prev().attr("src", "/images/No-Image-Placeholder.svg");
            $("#Picture").prev().attr("title", "尚無圖片");
            // inputType.previousSibling.src = "/image/No-Image-Placeholder.svg";
            // inputType.previousSibling.title = "尚無圖片";
        }
    }

}
// 檔案上傳發生change
$("#Picture").on("change", function () {
    // alert("change");
    preview(this);
});