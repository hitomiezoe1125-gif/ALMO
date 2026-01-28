$(function () {

  /*=================================================
  ハンバーガーメニュー
  ===================================================*/
  $(".sp-nav, .musk, .toggle_btn").removeClass("open");

  $(".toggle_btn").on("click", function () {
    $(".sp-nav, .musk, .toggle_btn").toggleClass("open");
  });

  $(".musk, .sp-nav a").on("click", function () {
    $(".sp-nav, .musk, .toggle_btn").removeClass("open");
  });


  /*=================================================
  ヘッダーの白い部分のアニメーション（TOPのみ）
  ===================================================*/
$(window).on('load', function () { // ページ全体の読み込み完了後に実行
  if ($('body').hasClass('home')) {

    const $musk = $('.header-musk');
    const windowH = $(window).height();
    let isInitialized = false;

    // 初期状態：画面外
    $musk.css({ transform: 'translateX(100%)' });

    // 少し遅らせてスライドアイン（演出）
    setTimeout(() => {
      $musk.css({
        transition: 'transform 1s ease-out',
        transform: 'translateX(0)'
      });
      isInitialized = true;
    }, 800);

    $(window).on('scroll', function () {
      if (!isInitialized) return;

      const scrollTop = $(this).scrollTop();
      const triggerH = windowH * 0.9;
      // スクロール量に応じて 0 〜 1 の進捗を計算
      let progress = Math.min(Math.max(scrollTop / triggerH, 0), 1);

      $musk.css({
        transition: 'none', // スクロール追従時はアニメーションをオフにする
        transform: `translateX(${progress * 100}%)`
      });
    });
  }
});


  /*=================================================
  90vhスクロールでヘッダー固定（TOPのみ）
  ===================================================*/
  if ($('body').hasClass('home')) {

    const triggerPoint = window.innerHeight * 0.9;
    const $nav = $('.nav');
    const $logo = $('header h1');

    $(window).on('scroll', function () {
      const scrollTop = $(this).scrollTop();

      $nav.toggleClass('is-fixed', scrollTop >= triggerPoint);
      $logo.toggleClass('is-fixed', scrollTop >= triggerPoint);
    });
  }


  /*=================================================
  スムーススクロール
  ===================================================*/
  $('a[href^="#"]').on('click', function () {
    const href = $(this).attr("href");
    const target = $(href === "#" || href === "" ? "html" : href);
    $("html, body").animate({ scrollTop: target.offset().top }, 400);
    return false;
  });


  /*=================================================
  h3 横棒アニメーション
  ===================================================*/
  function checkInView() {
    $('h3').each(function () {
      const elemTop = $(this).offset().top;
      const elemBottom = elemTop + $(this).outerHeight();
      const scrollTop = $(window).scrollTop();
      const windowBottom = scrollTop + $(window).height();

      if (elemBottom > scrollTop && elemTop < windowBottom) {
        $(this).addClass('active');
      }
    });
  }

  $(window).on('scroll', checkInView);
  checkInView();


  /*=================================================
  inview
  ===================================================*/
  $(window).on("scroll", function () {
    $(".inview").each(function () {
      const scroll = $(window).scrollTop();
      const target = $(this).offset().top;
      const windowHeight = $(window).height();

      if (scroll + windowHeight > target) {
        $(this).addClass("is-show");
      }
    });
  });


  /*=================================================
  flavors スライド
  ===================================================*/
  $('.flavors-slider').slick({
    slidesToShow: 4.8,
    autoplay: true,
    dots: true,
    arrows: true,
    responsive: [{
      breakpoint: 768,
      settings: { slidesToShow: 1 }
    }]
  });


  /* ===================================================
    4. フレーバー詳細モーダルの制御（スマホ・slick対応版）
      =================================================== */
  // $('.flavor-item').on('click', ...) ではなく $(document).on に変更
  $(document).on('click', '.flavor-item', function (e) {

    // スライダーの矢印をクリックしたときは反応させない
    if ($(e.target).closest('.slick-arrow').length) return;

    // ★重要：スマホでスワイプ（ドラッグ）した直後は開かないようにする
    if ($(this).hasClass('slick-active') && $(e.target).closest('.slick-list').hasClass('dragging')) return;

    const d = $(this).data();

    // データの流し込み
    $('#modal-title').html(d.title);
    $('#modal-desc').text(d.text);
    $('#modal-img').attr('src', d.img);
    $('#modal-ingredients').text(d.ingredients);
    $('#modal-allergy').text(d.allergy);
    $('#modal-price-cup-s').text(d.priceCupS);
    $('#modal-price-cup-d').text(d.priceCupD);
    $('#modal-price-cone-s').text(d.priceConeS);
    $('#modal-price-cone-d').text(d.priceConeD);

    // 背景色変更
    $('.modal-content').css('background-color', d.color);

    // モーダルを表示
    // .addClass('is-active') だけでなく .css('display', 'flex') も合わせると確実
    $('#flavor-modal').stop().fadeIn(300).css('display', 'flex').addClass('is-active');
    $('body').css('overflow', 'hidden');
  });

  // 閉じる処理（ここは以前のままでOKですが統合しておきます）
  $(document).on('click', '.close-btn, #flavor-modal', function (e) {
    if (!$(e.target).closest('.modal-content').length || $(e.target).hasClass('close-btn')) {
      $('#flavor-modal').fadeOut(300).removeClass('is-active');
      $('body').css('overflow', 'visible');
    }
  });



  /*=================================================
  NEWS 768px container制御（★エラー防止済）
  ===================================================*/
  const newsSection = document.getElementById("news");

  function toggleContainerClass() {
    if (!newsSection) return;

    newsSection.classList.toggle(
      "container",
      window.innerWidth > 768
    );
  }

  toggleContainerClass();
  window.addEventListener("resize", toggleContainerClass);


  /*=================================================
  NEWS モーダル（完成版）
  ===================================================*/
  $(document).on('click', '.news-item', function () {

    $('.modal-date').text($(this).data('date'));
    $('.modal-title').text($(this).data('title'));

    const body = $(this).data('body');
    const sentences = body.split('。');
    let html = '';

    sentences.forEach(text => {
      if (text) html += `<p>${text}。</p>`;
    });

    $('.modal-body').html(html);
    $('.news-modal-overlay').fadeIn(200);
    $('body').css('overflow', 'hidden');
  });

  // ❌ボタン
  $(document).on('click', '.news-modal-close', function (e) {
    e.stopPropagation();
    closeNewsModal();
  });

  // 黒背景
  $(document).on('click', '.news-modal-overlay', function (e) {
    if (!$(e.target).closest('.news-modal').length) {
      closeNewsModal();
    }
  });

  function closeNewsModal() {
    $('.news-modal-overlay').fadeOut(200);
    $('body').css('overflow', '');
  }

    // ==========================================================================
  // アクセス・コース一覧の画像拡大モーダル処理（閉じるボタン付き）
  // ==========================================================================

  // 画像または「クリックで拡大」テキストをクリックした時
  $(".course-item img, .course-item p").on("click", function () {
    // クリックされたのがpタグなら隣のimg、imgなら自分自身を取得
    const targetImg = $(this).is("p") ? $(this).siblings("img") : $(this);

    // モーダル用HTMLを組み立てる（ここでボタンを確実に含める）
    const modalHtml = `
        <div class="modal-inner">
            <button class="modal-close" aria-label="閉じる">×</button>
            <img src="${targetImg.attr('src')}" alt="${targetImg.attr('alt')}">
        </div>
    `;

    $("#grayDisplay")
      .html(modalHtml)
      .fadeIn(200)
      .css("display", "flex"); // 中央寄せのためにflexを指定

    return false;
  });

  // モーダルの背景をクリックして閉じる
  $("#grayDisplay").on("click", function (e) {
    // 画像そのものではなく、背景（#grayDisplay）または閉じるボタンをクリックした時だけ閉じる
    if ($(e.target).is("#grayDisplay") || $(e.target).hasClass("modal-close")) {
      $(this).fadeOut(200);
    }
  });

  // 閉じるボタン（後から生成される要素なのでdocumentで監視）
  $(document).on("click", ".modal-close", function () {
    $("#grayDisplay").fadeOut(200);
  });



  /*=================================================
  contact フォーム filled 制御
  ===================================================*/
  const fields = document.querySelectorAll(
    'input[type="text"], input[type="email"], input[type="tel"], textarea, select'
  );

  fields.forEach(field => {
    const checkFilled = () => {
      field.classList.toggle('filled', field.value.trim() !== "");
    };

    field.addEventListener('input', checkFilled);
    field.addEventListener('change', checkFilled);
    checkFilled();
  });

});
