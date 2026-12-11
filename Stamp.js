try {
    var endPage = this.numPages - 1;
    
    
    var stampWidth = 162;   
    var stampHeight = 142;  
    
  
    var marginLeft = 7;    
    var marginBottom = 145; 

    for (var p = 1; p <= endPage; p += 2) {
        
        var pageBox = this.getPageBox("Crop", p);
        if (!pageBox) pageBox = this.getPageBox("Media", p);
        if (!pageBox) continue;

        var left = pageBox[0];
        var bottom = Math.min(pageBox[1], pageBox[3]);

        var stampLeft = left + marginLeft;
        var stampBottom = bottom + marginBottom;
        var stampRight = stampLeft + stampWidth;
        var stampTop = stampBottom + stampHeight;

        
        this.addAnnot({
            type: "Stamp",
            page: p,
            rect: [stampLeft, stampBottom, stampRight, stampTop]
        });

        console.println("Штамп на странице: " + (p + 1));
    }

    app.alert("Готово!", 3);

} catch (e) {
    app.alert("Ошибка: " + e.message);
}
