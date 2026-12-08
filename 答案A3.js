//7委託書-暫存取值（S060001037 的 data）
function icEntrustmentLetterCollect($card) { 
    const idList = [];
    $card.find(".entrustmentPersonList .icPersonGroup").each(function (idx) {
        const personId = icGetPerson($card, idx);
        if (personId) {
            idList.push(personId);
        }
    });

    return {
        "id": idList,
        "branch": $card.find(".branch_EL").val() || "",
        "chequesCheck": $card.find(".chequesCheck").is(":checked") ? "1" : "0", // 勾選回傳 "1"，未勾選回傳 "0"（若後端要空字串改為 ""）
        "chequesBranch": $card.find(".chequesBranch").val() || "",
        "chequesMaturity": $card.find("input[name^='chequesMaturity']:checked").val() || "",
        "currentCheck": $card.find(".currentCheck").is(":checked") ? "1" : "0",
        "currentBranch": $card.find(".currentBranch").val() || "",
        "currentType": $card.find(".icDepositType").val() || "",
        "currentMaturity": $card.find("input[name^='currentMaturity']:checked").val() || ""
    };
}



//7委託書-回填（val 為下行的 data）
function icEntrustmentLetterFill($card, val) {
    // 1. 回填委託人（相容陣列 ["ID1", "ID2"] 或單筆字串 "ID1"，目前單筆直接取第 0 筆）
    const idList = Array.isArray(val.id) ? val.id : (val.id ? [val.id] : []);
    idList.forEach(function (personId, idx) {
        if (idx === 0) {
            icSetPerson($card, personId, idx);
        }
        // 若未來委託人也有動態新增列，可在此補上 idx > 0 的 append 邏輯
    });

    // 2. 回填借款分行
    $card.find(".branch_EL").val(val.branch || "");

    // 3. 回填支票存款區塊（相容字串 "1" 或布林值 true）
    $card.find(".chequesCheck").prop("checked", val.chequesCheck === "1" || val.chequesCheck === true);
    $card.find(".chequesBranch").val(val.chequesBranch || "");
    const chequesMaturity = (val.chequesMaturity !== undefined && val.chequesMaturity !== "") ? String(val.chequesMaturity) : "1";
    $card.find(`input[name^='chequesMaturity'][value='${chequesMaturity}']`).prop("checked", true);

    // 4. 回填其他存款區塊（注意對應 Collect 的 key 名稱 currentType）
    $card.find(".currentCheck").prop("checked", val.currentCheck === "1" || val.currentCheck === true);
    $card.find(".currentBranch").val(val.currentBranch || "");
    $card.find(".icDepositType").val(val.currentType || "");
    icRefreshEntrustAccount($card); // 回填存款別後，立即帶入對應的委扣帳號

    const currentMaturity = (val.currentMaturity !== undefined && val.currentMaturity !== "") ? String(val.currentMaturity) : "1";
    $card.find(`input[name^='currentMaturity'][value='${currentMaturity}']`).prop("checked", true);
}
