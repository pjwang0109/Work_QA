// 依委託書選取的「存款別（.icDepositType）」，從 #otherCommonTermsDiv 帶入對應帳號至 .icEntrustAccount
function icRefreshEntrustAccount($card) {
    const typeVal = $card.find(".icDepositType").val();
    const $source = $("#otherCommonTermsDiv");
    const accSelectorMap = {
        "1": ".currentAcc", // 活期
        "2": ".chequesAcc", // 活期儲蓄
        "3": ".forexAcc"    // 外匯活期
    };

    const selector = accSelectorMap[typeVal];
    const accNo = selector ? ($source.find(selector).first().val() || "") : "";
    $card.find(".icEntrustAccount").val(accNo);
}

// 事件委派綁定（檔案載入時執行一次）
function icBindEntrustmentEvents() {
    const cardSelector = "#indivdualCtableDiv .indivdualC_TableList[data-ictype='ENTRUSTMENT_LETTER']";

    // 1. 切換 .icDepositType 下拉選單時，帶入對應帳號（選回 0 請選擇時清空）
    $(document).on("change", `${cardSelector} .icDepositType`, function () {
        icRefreshEntrustAccount($(this).closest(".indivdualC_TableList"));
    });

    // 2. 上方 #otherCommonTermsDiv 內的這三個帳號欄位被修改時，同步更新所有委託書卡片
    $(document).on("input change", "#otherCommonTermsDiv .currentAcc, #otherCommonTermsDiv .chequesAcc, #otherCommonTermsDiv .forexAcc", function () {
        $(cardSelector).each(function () {
            icRefreshEntrustAccount($(this));
        });
    });
}
icBindEntrustmentEvents();
