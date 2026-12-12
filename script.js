function showOptions(name, number) {
    $("#home").hide();

    $("#options").removeClass("hidden").hide().fadeIn(300);

    $("#studentName").text(name + "'s Profile");

    $("#resumeLink").attr("href", "resume" + number + ".html");

    $("#biodataLink").attr("href", "biodata" + number + ".html");
}

function goHome() {
    $("#options").hide();
    $("#home").fadeIn(300);
}