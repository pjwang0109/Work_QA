//9切結書（不動產抵押）-回填（val 為下行的 data）
function icMortgageAffidavitFill($card, val) {
    if (!val) { return; }

    // 1. 回填立切結書人（甲方）：多筆人員陣列（共用下拉選單）
    const $firstList = $card.find(".mortgageFirstPersonList");
    $firstList.find(".icPersonGroup").slice(1).remove(); // 清空舊的動態列，只保留第 1 筆
    const idList = Array.isArray(val.id) ? val.id : (val.id ? [val.id] : []);
    idList.forEach(function (personId, idx) {
        if (idx > 0) {
            appendMortgageFirstPersonRow($firstList);
        }
        icSetPerson($card, personId, idx);
    });
    if (idList.length > 1) {
        icRefreshPageFields(); // 確保動態新增的 .icPerson 下拉選單都有填入選項並帶出姓名、統編
    }

    // 2. 回填立切結書人（乙方）：[{ name: "", code: "" }, ...]
    const $secondList = $card.find(".mortgageSecondPersonList");
    $secondList.find(".mortgageSecondRow").slice(1).remove(); // 清空舊的動態列，只保留第 1 筆
    const id1List = Array.isArray(val.id1) ? val.id1 : [];
    id1List.forEach(function (item, idx) {
        if (idx > 0) {
            appendMortgageSecondPersonRow($secondList);
        }
        const $row = $secondList.find(".mortgageSecondRow").eq(idx);
        $row.find(".mortgageSecondName").val(item.name || "");
        $row.find(".mortgageSecondId").val(item.code || "");
    });

    // 3. 回填土地地號、建築物建號/門牌
    $card.find(".landNum").val(val.evNo || "");
    $card.find(".buildNum").val(val.buildingBn || "");

    // 4. 回填二～六項 checkbox 與備註（相容字串 "1" 或布林 true）
    $card.find(".checkbox_2_MA").prop("checked", val.checkMemo2 === "1" || val.checkMemo2 === true);
    $card.find(".memo_2_MA").val(val.memo2 || "");

    $card.find(".checkbox_3_MA").prop("checked", val.checkMemo3 === "1" || val.checkMemo3 === true);
    $card.find(".memo_3_MA").val(val.memo3 || "");

    $card.find(".checkbox_4_MA").prop("checked", val.checkMemo4 === "1" || val.checkMemo4 === true);
    $card.find(".checkbox_4_1_MA").prop("checked", val.checkMemo4_1 === "1" || val.checkMemo4_1 === true);
    $card.find(".memo_4_MA").val(val.memo4 || "");

    $card.find(".checkbox_5_MA").prop("checked", val.checkMemo5 === "1" || val.checkMemo5 === true);
    $card.find(".memo_5_MA").val(val.memo5 || "");

    $card.find(".checkbox_6_MA").prop("checked", val.checkMemo6 === "1" || val.checkMemo6 === true);

    // 5. 回填第七項 radio（搭配 Init 動態改好的 name="checkbox_7_MA_序號"）
    if (val.checkMemo7 !== undefined && val.checkMemo7 !== "") {
        $card.find(`input[name^='checkbox_7_MA'][value='${String(val.checkMemo7)}']`).prop("checked", true);
    }
}
