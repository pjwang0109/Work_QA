//8企業金融服務各項收費標準-回填（val 為下行的 data）
function icCorporateFeeScheduleFill($card, val) {
    if (!val) { return; }

    // 1. 特別協議條款
    $card.find(".checkNonIndividual").prop("checked", val.checkNonIndividual === "1" || val.checkNonIndividual === true);
    $card.find(".nonIndividualText").val(val.nonIndividual || "");

    $card.find(".checkIndividual").prop("checked", val.checkIndividual === "1" || val.checkIndividual === true);
    $card.find(".individualText").val(val.individual || "");

    // 2. 本案實際收取費用
    $card.find(".checkSetup").prop("checked", val.checkSetup === "1" || val.checkSetup === true);
    $card.find(".setupText").val(val.setup || "");

    $card.find(".checkCredit").prop("checked", val.checkCredit === "1" || val.checkCredit === true);
    $card.find(".creditText").val(val.credit || "");

    $card.find(".checkManagement").prop("checked", val.checkManagement === "1" || val.checkManagement === true);
    $card.find(".managementText").val(val.management || "");

    $card.find(".checkAccount").prop("checked", val.checkAccount === "1" || val.checkAccount === true);
    $card.find(".accountText").val(val.account || "");

    $card.find(".checkChange").prop("checked", val.checkChange === "1" || val.checkChange === true);
    $card.find(".changeText").val(val.change || "");

    $card.find(".checkPenalty").prop("checked", val.checkPenalty === "1" || val.checkPenalty === true);
    $card.find(".penaltyText").val(val.penalty || "");

    $card.find(".checkOther").prop("checked", val.checkOther === "1" || val.checkOther === true);
    $card.find(".otherText").val(val.other || "");
}
