/******************************
 * Grammarly 解锁订阅（升级版）
 *
 * 原版脚本：yqc007 / Hausd0rff（2022-07-16）
 * 升级依据：HaoDH/Surge_module 的 GrammarlyPremium.js
 *           （2026-12-18 真 Pro 账号抓包，Grammarly Desktop 1.219.1.1）
 *
 * 覆盖接口：
 *   1) subscription.grammarly.com/api/v1|v2/subscription
 *      gateway.grammarly.com/subscription/api/v1/subscription
 *      - catalog 形式：isPremium=true / isFree=false / expirationDate
 *      - 旧的“单对象”形式：返回静态 Premium payload
 *   2) auth.grammarly.com/auth/v\d+/api/userinfo（v4/v5）+ auth/v\d+/user（Web v3 等）
 *      - 仅 Free 账号：type=Premium / free=false / plagiarismOn=true ...
 *   3) gateway.grammarly.com/passport/api/v1/passport
 *      - featureVisa：subscription_type=PRO / branding_set=PRO
 *   4) http-request 阶段：去掉 Accept-Encoding 里的 zstd/br
 *      （Surge 5.x 解压 zstd 失败会跳过脚本，强制回 gzip）
 *
 * 自托管：https://github.com/Pinevu/L
 * 仅供学习交流，禁止商业用途。
 ******************************/

var SUBSCRIPTION = {
  "isPremium": true,
  "nextPayDate": "Oct 28, 2999 4:56:52 AM",
  "isCancelled": false,
  "isDunning": false,
  "isPaymentMethodFailed": false,
  "isFree": false,
  "canCancelPlanSwitch": false,
  "isFreebie": false,
  "isPremiumConversion": true,
  "isLegacyPayPal": false,
  "isOnTrial": false,
  "currentPlan": {
    "id": 1005,
    "regularPlanId": 1005,
    "title": "Annual",
    "description": "1-year Grammarly Subscription",
    "regularPrice": 144.0,
    "regularPriceMoney": {
      "currency": "USD",
      "value": 144.0
    },
    "price": 144.0,
    "priceMoney": {
      "currency": "USD",
      "value": 144.0
    },
    "periodMonths": 12,
    "hasTrial": false,
    "trialDays": 0,
    "firstThreeMonthsPromo": 0,
    "baseInstitutionCampaign": false
  },
  "plans": [{
    "id": 1001,
    "regularPlanId": 1001,
    "title": "Monthly",
    "description": "1-month Grammarly Subscription",
    "regularPrice": 30.0,
    "regularPriceMoney": {
      "currency": "USD",
      "value": 30.0
    },
    "price": 30.0,
    "priceMoney": {
      "currency": "USD",
      "value": 30.0
    },
    "periodMonths": 1,
    "hasTrial": false,
    "trialDays": 0,
    "firstThreeMonthsPromo": 0,
    "baseInstitutionCampaign": false
  }, {
    "id": 1003,
    "regularPlanId": 1003,
    "title": "Quarterly",
    "description": "3-month Grammarly Subscription",
    "regularPrice": 60.0,
    "regularPriceMoney": {
      "currency": "USD",
      "value": 60.0
    },
    "price": 60.0,
    "priceMoney": {
      "currency": "USD",
      "value": 60.0
    },
    "periodMonths": 3,
    "hasTrial": false,
    "trialDays": 0,
    "firstThreeMonthsPromo": 0,
    "baseInstitutionCampaign": false
  }, {
    "id": 1005,
    "regularPlanId": 1005,
    "title": "Annual",
    "description": "1-year Grammarly Subscription",
    "regularPrice": 144.0,
    "regularPriceMoney": {
      "currency": "USD",
      "value": 144.0
    },
    "price": 144.0,
    "priceMoney": {
      "currency": "USD",
      "value": 144.0
    },
    "periodMonths": 12,
    "hasTrial": false,
    "trialDays": 0,
    "firstThreeMonthsPromo": 0,
    "baseInstitutionCampaign": false
  }],
  "institutionPlans": [{
    "id": 10200462,
    "regularPlanId": 10200462,
    "title": "Monthly",
    "description": "1-month Grammarly Subscription",
    "regularPrice": 25.0,
    "regularPriceMoney": {
      "currency": "USD",
      "value": 25.0
    },
    "price": 25.0,
    "priceMoney": {
      "currency": "USD",
      "value": 25.0
    },
    "periodMonths": 1,
    "hasTrial": false,
    "trialDays": 0,
    "firstThreeMonthsPromo": 0,
    "baseInstitutionCampaign": true
  }, {
    "id": 10200487,
    "regularPlanId": 10200487,
    "title": "Monthly",
    "description": "1-month Grammarly Subscription",
    "regularPrice": 25.0,
    "regularPriceMoney": {
      "currency": "USD",
      "value": 25.0
    },
    "price": 25.0,
    "priceMoney": {
      "currency": "USD",
      "value": 25.0
    },
    "periodMonths": 1,
    "hasTrial": true,
    "trialDays": 7,
    "firstThreeMonthsPromo": 0,
    "baseInstitutionCampaign": true
  }, {
    "id": 10200461,
    "regularPlanId": 10200461,
    "title": "Annual",
    "description": "1-year Grammarly Subscription",
    "regularPrice": 180.0,
    "regularPriceMoney": {
      "currency": "USD",
      "value": 180.0
    },
    "price": 180.0,
    "priceMoney": {
      "currency": "USD",
      "value": 180.0
    },
    "periodMonths": 12,
    "hasTrial": false,
    "trialDays": 0,
    "firstThreeMonthsPromo": 0,
    "baseInstitutionCampaign": true
  }, {
    "id": 10200486,
    "regularPlanId": 10200486,
    "title": "Annual",
    "description": "1-year Grammarly Subscription",
    "regularPrice": 180.0,
    "regularPriceMoney": {
      "currency": "USD",
      "value": 180.0
    },
    "price": 180.0,
    "priceMoney": {
      "currency": "USD",
      "value": 180.0
    },
    "periodMonths": 12,
    "hasTrial": true,
    "trialDays": 7,
    "firstThreeMonthsPromo": 0,
    "baseInstitutionCampaign": true
  }],
  "institutionEduPlans": [{
    "id": 10201059,
    "regularPlanId": 10201059,
    "title": "flat_edu_plan",
    "description": "A plan for EDU with flat pricing per seat.",
    "regularPrice": 50.0,
    "regularPriceMoney": {
      "currency": "USD",
      "value": 50.0
    },
    "price": 50.0,
    "priceMoney": {
      "currency": "USD",
      "value": 50.0
    },
    "periodMonths": 12,
    "hasTrial": false,
    "trialDays": 0,
    "firstThreeMonthsPromo": 0,
    "baseInstitutionCampaign": false
  }],
  "institutionDynamicPlans": [{
    "id": 10200578,
    "regularPlanId": 10200578,
    "title": "Annual",
    "description": "Annual tiered plan",
    "regularPrice": 150.0,
    "regularPriceMoney": {
      "currency": "USD",
      "value": 150.0
    },
    "price": 150.0,
    "priceMoney": {
      "currency": "USD",
      "value": 150.0
    },
    "periodMonths": 12,
    "hasTrial": false,
    "trialDays": 0,
    "firstThreeMonthsPromo": 0,
    "baseInstitutionCampaign": true,
    "priceTiers": [{
      "price": 150.0,
      "priceMoney": {
        "currency": "USD",
        "value": 150.0
      },
      "fromSeats": 0,
      "toSeats": 9
    }, {
      "price": 145.0,
      "priceMoney": {
        "currency": "USD",
        "value": 145.0
      },
      "fromSeats": 10,
      "toSeats": 49
    }, {
      "price": 140.0,
      "priceMoney": {
        "currency": "USD",
        "value": 140.0
      },
      "fromSeats": 50,
      "toSeats": 149
    }]
  }, {
    "id": 10200582,
    "regularPlanId": 10200582,
    "title": "Annual",
    "description": "Annual tiered plan",
    "regularPrice": 150.0,
    "regularPriceMoney": {
      "currency": "USD",
      "value": 150.0
    },
    "price": 150.0,
    "priceMoney": {
      "currency": "USD",
      "value": 150.0
    },
    "periodMonths": 12,
    "hasTrial": true,
    "trialDays": 7,
    "firstThreeMonthsPromo": 0,
    "baseInstitutionCampaign": true,
    "priceTiers": [{
      "price": 150.0,
      "priceMoney": {
        "currency": "USD",
        "value": 150.0
      },
      "fromSeats": 0,
      "toSeats": 9
    }, {
      "price": 145.0,
      "priceMoney": {
        "currency": "USD",
        "value": 145.0
      },
      "fromSeats": 10,
      "toSeats": 49
    }, {
      "price": 140.0,
      "priceMoney": {
        "currency": "USD",
        "value": 140.0
      },
      "fromSeats": 50,
      "toSeats": 149
    }]
  }],
  "pricingOptions": {
    "discountSuppressed": false,
    "taxDisplayType": "none",
    "individualSubscriptionExclusivePricingEnabled": false,
    "renewalPriceType": "INCLUSIVE"
  },
  "paymentMethodOptions": {
    "payPalDisabled": false,
    "americanExpressDisabled": false,
    "disabledCardTypes": []
  },
  "paymentMethod": "creditCard",
  "subscriptionPaymentMethods": ["creditCard"],
  "creditCard": {
    "cardType": "Visa"
  },
  "isAppleSubscription": false,
  "isGooglePlaySubscription": false,
  "isSamsungPlan": false,
  "customerSince": "Aug 27, 2020 8:11:05 PM",
  "lastSubscribedDate": "Oct 20, 2021 4:56:55 AM",
  "state": "DEFAULT"
};

(function () {
  'use strict';

  // 与真 Pro 账号（Desktop 1.219.1.1，2026-12-18 抓包）对齐的取值
  var CONFIG = {
    userinfoType: 'Premium',
    passportSubscription: 'PRO',
    brandingSet: 'PRO'
  };

  var url = ($request && $request.url) || '';

  // ---------- http-request 阶段：去掉 Accept-Encoding 的 zstd / br ----------
  // Surge 5.x 脚本解压不了 zstd，会报 "Decompress body data failed" 并跳过脚本，
  // 这里强制让服务器回 gzip，保证 http-response 阶段能正常处理 body。
  if (typeof $response === 'undefined') {
    try {
      var hs = $request.headers || {};
      var keys = Object.keys(hs);
      var changed = false;
      keys.forEach(function (k) {
        if (String(k).toLowerCase() === 'accept-encoding') {
          var before = String(hs[k]);
          var after = before.split(',').map(function (s) { return s.trim(); })
            .filter(function (s) { return s && !/^(zstd|br)$/i.test(s); }).join(', ');
          if (!after) after = 'gzip';
          if (after !== before) { hs[k] = after; changed = true; }
        }
      });
      if (changed) { $done({ headers: hs }); return; }
    } catch (e) {}
    $done({});
    return;
  }

  var raw = $response && $response.body;
  if (!raw) { $done({}); return; }

  // ---------- 1) subscription：v1 / v2 + gateway 的 subscription ----------
  var subMatch = /^https?:\/\/subscription\.grammarly\.com\/api\/(v\d+)\/subscription(?:$|\?)/.exec(url);
  var isGatewaySub = /^https?:\/\/gateway\.grammarly\.com\/subscription\/api\/v1\/subscription(?:$|\?)/.test(url);

  if (subMatch || isGatewaySub) {
    var subJson = null;
    try { subJson = JSON.parse(raw); } catch (e) { subJson = null; }
    var isCatalogue = subJson && typeof subJson === 'object' && !Array.isArray(subJson) &&
      ('plans' in subJson || 'proPlans' in subJson || 'pricingOptions' in subJson || 'countryCode' in subJson);

    if (!isCatalogue) {
      // 旧的“单对象”格式 → 直接返回 yqc007 的静态 Premium payload
      $done({ body: JSON.stringify(SUBSCRIPTION) });
      return;
    }
    if (subJson.isPremium === true) { $done({}); return; }   // 已是付费包，原样放行
    subJson.isPremium = true;
    if (!subJson.expirationDate) subJson.expirationDate = 'Dec 31, 2099, 12:00:00 AM';
    if ('isFree' in subJson) subJson.isFree = false;
    if ('isFreebie' in subJson) subJson.isFreebie = false;
    // iOS App 用到的字段（参考 2026-10-26 iOS 解锁脚本 k4z3x0r）
    subJson.type = 'Premium';
    subJson.free = false;
    subJson.freemium = false;
    subJson.grammarlyEdu = true;
    subJson.plagiarismOn = true;
    subJson.institutionProofit = true;
    subJson.Proofit = true;
    subJson.isAppleSubscription = true;
    if (!subJson.nextPayDate) subJson.nextPayDate = 'Oct 28, 2999 4:56:52 AM';
    if (!subJson.description) subJson.description = '1-year Grammarly Subscription';
    if (!subJson.title) subJson.title = 'Annual';
    $done({ body: JSON.stringify(subJson) });
    return;
  }

  var json;
  try { json = JSON.parse(raw); } catch (e) { $done({}); return; }

  // ---------- 2) userinfo：auth/v\d+/api/userinfo（v4/v5）+ auth/v\d+/user（v3 等） ----------
  if (/^https?:\/\/auth\.grammarly\.com\/auth\/(?:v\d+\/api\/userinfo|v\d+\/user)(?:$|\?)/.test(url)) {
    var u = json;
    var isFree = !!u && (u.free === true || /^free$/i.test(String(u.type || '')));
    if (!isFree) { $done({}); return; }
    u.type = CONFIG.userinfoType;
    u.free = false;
    u.plagiarismOn = true;
    // —— 以下为 iOS App 认的字段（参考 2026-10-26 的 iOS 解锁脚本 k4z3x0r） ——
    u.freemium = false;
    u.grammarlyEdu = true;
    u.institutionProofit = true;
    u.Proofit = true;
    u.isAppleSubscription = true;
    u.isPremium = true;
    if (u.editorFeatures && typeof u.editorFeatures === 'object') {
      u.editorFeatures.plagiarismDisabled = false;
      if ('proofit' in u.editorFeatures) u.editorFeatures.proofit = true;
    }
    u.institutionPlagiarismDisabled = false;
    // groups 里的 freemium 标签（App 可能据此显示 Free）
    if (Array.isArray(u.groups) && u.groups.indexOf('freemium') >= 0) {
      u.groups = u.groups.filter(function (g) { return g !== 'freemium'; });
    }
    $done({ body: JSON.stringify(u) });
    return;
  }

  // ---------- 3) passport：gateway.grammarly.com/passport/api/v1/passport ----------
  if (/^https?:\/\/gateway\.grammarly\.com\/passport\/api\/v1\/passport(?:$|\?)/.test(url)) {
    var passport = json && json.passport;
    if (passport) {
      var visas = Array.isArray(passport.featureVisa) ? passport.featureVisa : [];
      var current = {};
      visas.forEach(function (v) {
        if (v && v.featureReference) current[v.featureReference] = v.entitlement || {};
      });
      var subType = current.subscription_type && String(current.subscription_type.stringValue || '');
      var brandType = current.branding_set && String(current.branding_set.stringValue || '');
      // 已有付费包（PRO/PREMIUM/PLUS/BUSINESS...）→ 不干预
      if ((subType && !/^FREE$/i.test(subType)) || (brandType && !/^FREE$/i.test(brandType))) { $done({}); return; }

      var setVisa = function (ref, entitlement) {
        var found = false;
        visas.forEach(function (v) {
          if (v && v.featureReference === ref) { v.entitlement = entitlement; found = true; }
        });
        if (!found) visas.push({ featureReference: ref, entitlement: entitlement });
      };
      setVisa('subscription_type', { stringValue: CONFIG.passportSubscription });
      setVisa('branding_set', { stringValue: CONFIG.brandingSet });
      passport.featureVisa = visas;
    }
    $done({ body: JSON.stringify(json) });
    return;
  }

  // 其他 URL：不动
  $done({});
})();
