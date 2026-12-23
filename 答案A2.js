// 新增切結書卡片時，帶入擔保品預設值
    if (icType === "MORTGAGE_AFFIDAVIT") {
        const defaultCollateral = $("#guaranteesDiv").find(".collateral").first().val() || "";
        $card.find(".landNum, .buildNum").val(defaultCollateral);
    }
