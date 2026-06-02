(function () {
    let sldr_idx = 0;
    let sldr_trck = document.getElementById('sldr_trck');
    let sldr_itms = document.querySelectorAll('.sldr_itm');
    let sldr_prev = document.getElementById('sldr_prev');
    let sldr_next = document.getElementById('sldr_next');
    let dots_box = document.getElementById('sldr_dots');
    let auto_int;
    let moving = false;

    function make_dots() {
        if (!dots_box) return;
        dots_box.innerHTML = '';
        for (let i = 0; i < sldr_itms.length; i++) {
            let d = document.createElement('div');
            d.className = 'sldr_dot';
            if (i === sldr_idx) d.classList.add('act');
            d.addEventListener('click', (function (idx) { return function () { go_slide(idx); }; })(i));
            dots_box.appendChild(d);
        }
    }

    function upd_dots() {
        let dots = document.querySelectorAll('.sldr_dot');
        dots.forEach(function (d, i) {
            if (i === sldr_idx) d.classList.add('act');
            else d.classList.remove('act');
        });
    }

    function go_slide(n) {
        if (moving) return;
        if (n < 0) n = 0;
        if (n >= sldr_itms.length) n = sldr_itms.length - 1;
        if (n === sldr_idx) return;
        moving = true;
        sldr_idx = n;
        sldr_trck.style.transform = 'translateX(-' + (sldr_idx * 100) + '%)';
        upd_dots();
        reset_auto();
        setTimeout(function () { moving = false; }, 500);
    }

    function nxt_slide() {
        if (moving) return;
        let n = (sldr_idx + 1 >= sldr_itms.length) ? 0 : sldr_idx + 1;
        go_slide(n);
    }

    function prv_slide() {
        if (moving) return;
        let n = (sldr_idx - 1 < 0) ? sldr_itms.length - 1 : sldr_idx - 1;
        go_slide(n);
    }

    function start_auto() {
        if (auto_int) clearInterval(auto_int);
        auto_int = setInterval(function () { nxt_slide(); }, 5000);
    }

    function reset_auto() {
        if (auto_int) clearInterval(auto_int);
        start_auto();
    }

    function stop_auto() {
        if (auto_int) {
            clearInterval(auto_int);
            auto_int = null;
        }
    }

    if (sldr_prev) {
        sldr_prev.addEventListener('click', function () {
            prv_slide();
            reset_auto();
        });
    }
    if (sldr_next) {
        sldr_next.addEventListener('click', function () {
            nxt_slide();
            reset_auto();
        });
    }
    if (sldr_trck) {
        sldr_trck.addEventListener('mouseenter', stop_auto);
        sldr_trck.addEventListener('mouseleave', start_auto);
    }

    make_dots();
    start_auto();

    function close_all() {
        let c_drp = document.getElementById('cat_drp');
        if (c_drp) c_drp.classList.remove('open');
        let l_drp = document.getElementById('lng_drp');
        if (l_drp) l_drp.classList.remove('open');
        let a_drp = document.getElementById('acc_drp');
        if (a_drp) a_drp.classList.remove('open');
        let l_btn = document.getElementById('lng_btn');
        if (l_btn) l_btn.classList.remove('act_drop');
        let a_btn = document.getElementById('acc_btn');
        if (a_btn) a_btn.classList.remove('act_drop');
    }

    let cat_btn = document.getElementById('cat_btn');
    let cat_drp = document.getElementById('cat_drp');
    let cat_lbl = document.getElementById('cat_lbl');

    if (cat_btn) {
        cat_btn.addEventListener('click', function (e) {
            e.stopPropagation();
            let op = cat_drp.classList.contains('open');
            close_all();
            if (!op) cat_drp.classList.add('open');
        });
    }

    if (cat_drp) {
        let its = cat_drp.querySelectorAll('li');
        its.forEach(function (li) {
            li.addEventListener('click', function (e) {
                e.stopPropagation();
                let vl = this.getAttribute('data-val');
                if (cat_lbl) {
                    cat_lbl.textContent = (vl === 'All Departments') ? 'All' : vl;
                }
                cat_drp.classList.remove('open');
                its.forEach(function (l) { l.classList.remove('cat_act'); });
                this.classList.add('cat_act');
            });
        });
    }

    let lng_btn = document.getElementById('lng_btn');
    let lng_drp = document.getElementById('lng_drp');
    if (lng_btn) {
        lng_btn.addEventListener('click', function (e) {
            e.stopPropagation();
            let op = lng_drp.classList.contains('open');
            close_all();
            if (!op) {
                lng_drp.classList.add('open');
                this.classList.add('act_drop');
            }
        });
    }

    let acc_btn = document.getElementById('acc_btn');
    let acc_drp = document.getElementById('acc_drp');
    if (acc_btn) {
        acc_btn.addEventListener('click', function (e) {
            e.stopPropagation();
            let op = acc_drp.classList.contains('open');
            close_all();
            if (!op) {
                acc_drp.classList.add('open');
                this.classList.add('act_drop');
            }
        });
    }

    let dlv_btn = document.getElementById('dlv_btn');
    let mdl = document.getElementById('mdl_overlay');
    let mdl_cls = document.getElementById('mdl_cls');
    if (dlv_btn) {
        dlv_btn.addEventListener('click', function () {
            close_all();
            if (mdl) mdl.classList.add('open');
        });
    }
    if (mdl_cls) {
        mdl_cls.addEventListener('click', function () {
            if (mdl) mdl.classList.remove('open');
        });
    }
    if (mdl) {
        mdl.addEventListener('click', function (e) {
            if (e.target === this) this.classList.remove('open');
        });
    }

    document.addEventListener('click', function () { close_all(); });
    if (cat_drp) cat_drp.addEventListener('click', function (e) { e.stopPropagation(); });
    if (lng_drp) lng_drp.addEventListener('click', function (e) { e.stopPropagation(); });
    if (acc_drp) acc_drp.addEventListener('click', function (e) { e.stopPropagation(); });

    let bk_imgs = [
        "https://m.media-amazon.com/images/I/813twfPlzhL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/811M8UKz6cL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/81P0NvoRrWL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/81RN-v3p+wL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/7186aAI6FFL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/7169bZ6hrNL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/91ENQs2KLAL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/71TSniTsAzL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/81PndgdGCXL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/81pFuCA04TL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/81uetwUKZjL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/81uBx9POf1L._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/81YNkSjQ+XL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/81mpSoJzv4L._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/81EnVkq5A5L._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/71CC6vq83nL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/81qlULQ48yL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/81zdXb2G3IL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/81U6MfN1ZPL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/81w4KdvCRkL._AC_SY200_.jpg"
    ];
    let bk_page = 0;
    let per_page = 7;
    let tot_pages = Math.ceil(bk_imgs.length / per_page);
    let bk_trck = document.getElementById('bks_trck');
    let bk_prev = document.getElementById('bks_prev');
    let bk_next = document.getElementById('bks_next');
    let bk_dots = document.getElementById('bks_dots');

    function render_bks() {
        if (!bk_trck) return;
        let st = bk_page * per_page;
        let en = st + per_page;
        let pg = bk_imgs.slice(st, en);
        bk_trck.innerHTML = '';
        pg.forEach(function (url, idx) {
            let d = document.createElement('div');
            d.className = 'bok_itm';
            d.innerHTML = '<img src="' + url + '"><div class="bok_title">Best Seller Book</div><div class="bok_author">Top Author</div>';
            bk_trck.appendChild(d);
        });
        upd_bk_dots();
    }

    function upd_bk_dots() {
        if (!bk_dots) return;
        bk_dots.innerHTML = '';
        for (let i = 0; i < tot_pages; i++) {
            let d = document.createElement('div');
            d.className = 'bks_dot';
            if (i === bk_page) d.classList.add('act');
            d.addEventListener('click', (function (pg) { return function () { bk_page = pg; render_bks(); }; })(i));
            bk_dots.appendChild(d);
        }
    }

    if (bk_prev) {
        bk_prev.addEventListener('click', function () {
            if (bk_page > 0) {
                bk_page--;
                render_bks();
            }
        });
    }
    if (bk_next) {
        bk_next.addEventListener('click', function () {
            if (bk_page < tot_pages - 1) {
                bk_page++;
                render_bks();
            }
        });
    }
    render_bks();

    let top_imgs = [
        "https://m.media-amazon.com/images/I/71W30D5Q7jL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/61+EzHqWQ1L._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/51h+HsjF86L._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/71eOzOVSrDL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/71F-OB4ZulL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/619Q6e1wgLL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/71EXlebwNpL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/71fbmLKvAZL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/6185GBsaDdL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/61UnHZ+RZ2L._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/71Qb2Gb8w8L._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/71vzJZJCn+L._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/616ap5J-syL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/51MvSw9wmoL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/919zbwOLhEL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/71uu1kNr8xL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/61tKRv3srCL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/51qcXHtq4eL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/71hVRXFdRLL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/71jsB-cBRUL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/61uimtWRLwL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/514VQ7Q6hCL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/71o6OkzBYXL._AC_SY200_.jpg",
        "https://m.media-amazon.com/images/I/71eNHobJnWL._AC_SY200_.jpg"
    ];
    let top_page = 0;
    let top_per = 7;
    let top_total = Math.ceil(top_imgs.length / top_per);
    let top_trck = document.getElementById('top_trck');
    let top_prev = document.getElementById('top_prev');
    let top_next = document.getElementById('top_next');
    let top_dots = document.getElementById('top_dots');

    function render_top() {
        if (!top_trck) return;
        let st = top_page * top_per;
        let en = st + top_per;
        let pg = top_imgs.slice(st, en);
        top_trck.innerHTML = '';
        pg.forEach(function (url) {
            let d = document.createElement('div');
            d.className = 'bok_itm';
            d.innerHTML = '<img src="' + url + '"><div class="bok_title">Top Seller Book</div><div class="bok_author">Bestselling Author</div>';
            top_trck.appendChild(d);
        });
        upd_top_dots();
    }

    function upd_top_dots() {
        if (!top_dots) return;
        top_dots.innerHTML = '';
        for (let i = 0; i < top_total; i++) {
            let d = document.createElement('div');
            d.className = 'bks_dot';
            if (i === top_page) d.classList.add('act');
            d.addEventListener('click', (function (pg) { return function () { top_page = pg; render_top(); }; })(i));
            top_dots.appendChild(d);
        }
    }

    if (top_prev) {
        top_prev.addEventListener('click', function () {
            if (top_page > 0) {
                top_page--;
                render_top();
            }
        });
    }
    if (top_next) {
        top_next.addEventListener('click', function () {
            if (top_page < top_total - 1) {
                top_page++;
                render_top();
            }
        });
    }
    render_top();
})();