// =========================================================================
// 約據-切結書（不動產抵押） (MORTGAGE_AFFIDAVIT)
// =========================================================================

// 0. 確保單一卡片的第七項 radio (checkbox_7_MA) 擁有獨立的 name（不依賴外部呼叫 Init）
function ensureMortgageRadioName($card) {
    const $radios = $card.find("input[name='checkbox_7_MA']");
    if ($radios.length > 0) {
        const uniqueSuffix = Date.now() + "_" + Math.floor(Math.random() * 10000);
        $radios.attr("name", `checkbox_7_MA_${uniqueSuffix}`);
    }
}

// 0-1. 乙方姓名即時串接：重算「單一卡片內」所有乙方姓名，以「、」串接填入 .mortgageSecAllName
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

// 0-2. 事件委派綁定（支援動態新增列與多張卡片隔離，檔案載入時執行一次）
function icBindMortgageAffidavitEvents() {
    const cardSelector = "#indivdualCtableDiv .indivdualC_TableList[data-ictype='MORTGAGE_AFFIDAVIT']";

    // 即時串接乙方姓名
    $(document).on("input change", `${cardSelector} .mortgageSecondName`, function () {
        const $card = $(this).closest(".indivdualC_TableList");
        icRefreshMortgageSecAllName($card);
    });

    // 點選或聚焦第七項 radio 前，自動為該張卡片換上獨立的 name，防止多張卡片互相覆蓋
    $(document).on("mousedown focus", `${cardSelector} input[name='checkbox_7_MA']`, function () {
        const $card = $(this).closest(".indivdualC_TableList");
        ensureMortgageRadioName($card);
    });
}
icBindMortgageAffidavitEvents();

// 1. 動態建立：立切結書人（甲方）整組 HTML（第二筆起附帶刪除按鈕）
function appendMortgageFirstPersonRow($list) {
    const $row = $(`
        <div class="icPersonGroup mortgageFirstRow mt-3 pt-2 border-top">
            <div class="form-group form-inline my-3">
                <span class="mr-2">立切結書人（甲方）：</span>
                <select class="form-control mr-2 icPerson">
                    <option value="">請選擇</option>
                </select>
                <input type="text" class="form-control col-3 icPersonName" disabled>
                <button type="button" class="ml-2 btn btn-danger" onclick="delMortgageFirstPersonBtn(this)">×</button>
            </div>

            <div class="form-group form-inline my-3">
                <span class="mr-2">統一編號/身分證字號：</span>
                <input type="text" class="form-control col-3 icPersonId" disabled>
            </div>
        </div>
    `);
    $list.append($row);
}

// 按鈕事件：新增立切結書人（甲方）
function addMortgageFirstPersonBtn(obj) {
    const $list = $(obj).closest(".mortgageFirstPersonList");
    appendMortgageFirstPersonRow($list);
    icRefreshPageFields();
}

// 按鈕事件：刪除立切結書人（甲方）
function delMortgageFirstPersonBtn(obj) {
    $(obj).closest(".icPersonGroup").remove();
}

// 2. 動態建立：立切結書人（乙方）整組 HTML（第二筆起附帶刪除按鈕）
function appendMortgageSecondPersonRow($list) {
    const $row = $(`
        <div class="mortgageSecondRow mt-3 pt-2 border-top">
            <div class="form-group form-inline my-3">
                <span class="mr-2">姓名：</span>
                <input type="text" class="form-control col-3 mortgageSecondName">
                <button type="button" class="ml-2 btn btn-danger" onclick="delMortgageSecondPersonBtn(this)">×</button>
            </div>

            <div class="form-group form-inline my-3">
                <span class="mr-2">統一編號/身分證字號：</span>
                <input type="text" class="form-control col-3 mortgageSecondId" style="text-transform: uppercase;" maxlength="10" oninput="strAZ09_OninputHandler(this)">
            </div>
        </div>
    `);
    $list.append($row);
}

// 按鈕事件：新增立切結書人（乙方）
function addMortgageSecondPersonBtn(obj) {
    const $list = $(obj).closest(".mortgageSecondPersonList");
    appendMortgageSecondPersonRow($list);
}

// 按鈕事件：刪除立切結書人（乙方）
function delMortgageSecondPersonBtn(obj) {
    const $card = $(obj).closest(".indivdualC_TableList");
    $(obj).closest(".mortgageSecondRow").remove();
    icRefreshMortgageSecAllName($card);
}

// 3. 暫存取值（S060001037 的 data）
function icMortgageAffidavitCollect($card) {
    // 立切結書人（甲方）陣列
    const idList = [];
    $card.find(".mortgageFirstPersonList .icPersonGroup").each(function (idx) {
        const personId = icGetPerson($card, idx);
        if (personId) {
            idList.push(personId);
        }
    });

    // 立切結書人（乙方）陣列：[{ name: "", code: "" }, ...]
    const id1List = [];
    $card.find(".mortgageSecondPersonList .mortgageSecondRow").each(function () {
        const $row = $(this);
        const name = ($row.find(".mortgageSecondName").val() || "").trim();
        const code = ($row.find(".mortgageSecondId").val() || "").trim();
        if (name || code) {
            id1List.push({
                "name": name,
                "code": code
            });
        }
    });

    return {
        "id": idList,
        "id1": id1List,
        "evNo": $card.find(".landNum").val() || "",
        "buildingBn": $card.find(".buildNum").val() || "",
        "checkMemo2": $card.find(".checkbox_2_MA").is(":checked") ? "1" : "0",
        "memo2": $card.find(".memo_2_MA").val() || "",
        "checkMemo3": $card.find(".checkbox_3_MA").is(":checked") ? "1" : "0",
        "memo3": $card.find(".memo_3_MA").val() || "",
        "checkMemo4": $card.find(".checkbox_4_MA").is(":checked") ? "1" : "0",
        "checkMemo4_1": $card.find(".checkbox_4_1_MA").is(":checked") ? "1" : "0",
        "memo4": $card.find(".memo_4_MA").val() || "",
        "checkMemo5": $card.find(".checkbox_5_MA").is(":checked") ? "1" : "0",
        "memo5": $card.find(".memo_5_MA").val() || "",
        "checkMemo6": $card.find(".checkbox_6_MA").is(":checked") ? "1" : "0",
        "checkMemo7": $card.find("input[name^='checkbox_7_MA']:checked").val() || ""
    };
}

// 4. 回填（val 為下行的 data）
function icMortgageAffidavitFill($card, val) {
    if (!val) { return; }

    // 先確保這張卡片的 radio name 是獨立的，再進行回填
    ensureMortgageRadioName($card);

    // 回填立切結書人（甲方）
    const $firstList = $card.find(".mortgageFirstPersonList");
    $firstList.find(".icPersonGroup").slice(1).remove();
    const idList = Array.isArray(val.id) ? val.id : (val.id ? [val.id] : []);
    idList.forEach(function (personId, idx) {
        if (idx > 0) {
            appendMortgageFirstPersonRow($firstList);
        }
        icSetPerson($card, personId, idx);
    });
    if (idList.length > 1) {
        icRefreshPageFields();
    }

    // 回填立切結書人（乙方）
    const $secondList = $card.find(".mortgageSecondPersonList");
    $secondList.find(".mortgageSecondRow").slice(1).remove();
    const id1List = Array.isArray(val.id1) ? val.id1 : [];
    id1List.forEach(function (item, idx) {
        if (idx > 0) {
            appendMortgageSecondPersonRow($secondList);
        }
        const $row = $secondList.find(".mortgageSecondRow").eq(idx);
        $row.find(".mortgageSecondName").val(item.name || "");
        $row.find(".mortgageSecondId").val(item.code || "");
    });
    icRefreshMortgageSecAllName($card);

    // 回填土地地號、建築物建號/門牌
    $card.find(".landNum").val(val.evNo || "");
    $card.find(".buildNum").val(val.buildingBn || "");

    // 回填二～六項 checkbox 與備註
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

    // 回填第七項 radio
    if (val.checkMemo7 !== undefined && val.checkMemo7 !== "") {
        $card.find(`input[name^='checkbox_7_MA'][value='${String(val.checkMemo7)}']`).prop("checked", true);
    }
}
