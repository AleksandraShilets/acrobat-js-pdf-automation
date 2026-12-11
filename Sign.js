try {
    var endPage = this.numPages - 1;

    
    var stpW = 135; var stpH = 135;
    var stpL = 65;  var stpB = 125;   

    // 2. НАСТРОЙКИ ПОДПИСЕЙ 
    var sigW = 140; var sigH = 60;
    

    var posBottom = [175, 160]; // Внизу у печати
    var posTopLeft = [200, 335]; // У Руководителя 
    var posTopRight = [535, 335]; // У Главбуха 

    for (var p = 1; p <= endPage; p += 2) {
        var pageBox = this.getPageBox("Crop", p);
        if (!pageBox) pageBox = this.getPageBox("Media", p);
        if (!pageBox) continue;

        var left = pageBox[0];
        var bottom = Math.min(pageBox[1], pageBox[3]);

        // ПОДПИСЬ ВНИЗУ
        this.addAnnot({
            type: "Stamp", page: p,
            rect: [left + posBottom[0], bottom + posBottom[1], left + posBottom[0] + sigW, bottom + posBottom[1] + sigH]
        });

        // СТАВИМ ПОДПИСЬ К РУКОВОДИТЕЛЮ        
 this.addAnnot({
            type: "Stamp", page: p,
            rect: [left + posTopLeft[0], bottom + posTopLeft[1], left + posTopLeft[0] + sigW, bottom + posTopLeft[1] + sigH]
        });

        //СТАВИМ ПОДПИСЬ К ГЛАВБУХУ
        this.addAnnot({
            type: "Stamp", page: p,
            rect: [left + posTopRight[0], bottom + posTopRight[1], left + posTopRight[0] + sigW, bottom + posTopRight[1] + sigH]
        });

        
        console.println("Страница " + (p + 1) + ": все 4 элемента проставлены");
    }

    app.alert("Готово! ", 3);

} catch (e) {
    app.alert("Ошибка: " + e.message);
}
