// 1. 核心函式：重算「單一卡片內」所有乙方姓名，以「、」串接填入 .mortgageSecAllName
function icRefreshMortgageSecAllName($card) {
    const names = [];
    $card.find(".mortgageSecondPersonList .mortgageSecondName").each(function () {
        const name = ($(this).val() || "").trim();
        if (name) {
            names.push(name);
        }
    });
    $card.find(".mortgageSecAllName").val(names.join("、"));
}

// 2. 事件委派綁定（在檔案載入時執行一次，支援動態新增列與多張切結書互不干擾）
function icBindMortgageAffidavitEvents() {
    const cardSelector = "#indivdualCtableDiv .indivdualC_TableList[data-ictype='MORTGAGE_AFFIDAVIT']";

    $(document).on("input change", `${cardSelector} .mortgageSecondName`, function () {
        // 用 closest 找到「觸發輸入的那一張卡片」，不會動到其他張切結書
        const $card = $(this).closest(".indivdualC_TableList");
        icRefreshMortgageSecAllName($card);
    });
}
icBindMortgageAffidavitEvents();




function delMortgageSecondPersonBtn(obj) {
    const $card = $(obj).closest(".indivdualC_TableList"); // 先抓卡片
    $(obj).closest(".mortgageSecondRow").remove();         // 再刪這列
    icRefreshMortgageSecAllName($card);                    // 立刻重算該卡片的乙方名單
}
