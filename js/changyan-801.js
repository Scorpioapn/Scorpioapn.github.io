// Complete example for Modern. Classic and relay skeletons retain their existing defaults.
(function (root) {
  function changyan801(base) {
    const officers = "President 会长：Jessica\nVPE 教育副会长：史迪仔\nVPM 会员副会长：燕微\nVPPR 公关副会长：斯敏Venus\nSecretary 秘书长：女侠\nTreasurer 财务官：聪聪\nSAA 接待官：女侠\nIPP 前主席：燕微";
    const example = {
      "meetingNo": "801",
      "theme": "深圳人眼中的世界",
      "wordOfDay": "连接",
      "date": "2026-11-24",
      "manager": "斯敏",
      "posterDesigner": "",
      "nextTheme": "谢谢你，XXX",
      "nextMeetingDate": "2026-12-01",
      "items": [
        {
          "id": "s-open",
          "title": "一、开场环节",
          "kind": "section"
        },
        {
          "id": "i-guest-checkin",
          "title": "来宾入会，相互认识与交流",
          "kind": "item",
          "time": "19:20",
          "duration": "5",
          "person": "全体会员",
          "detail": ""
        },
        {
          "id": "i-warmup",
          "title": "暖场互动",
          "kind": "item",
          "time": "19:25",
          "duration": "5",
          "person": "全体会员",
          "detail": ""
        },
        {
          "id": "i-rules",
          "title": "事务官宣布会议规则",
          "kind": "item",
          "time": "19:30",
          "duration": "1",
          "person": "Venus斯敏",
          "detail": ""
        },
        {
          "id": "i-president",
          "title": "主席致词",
          "kind": "item",
          "time": "19:31",
          "duration": "3",
          "person": "燕微",
          "detail": ""
        },
        {
          "id": "i-host-open",
          "title": "总主持开场，介绍会议流程",
          "kind": "item",
          "time": "19:34",
          "duration": "2",
          "person": "Venus斯敏",
          "detail": ""
        },
        {
          "id": "i-timer-declare",
          "title": "时间官宣言",
          "kind": "item",
          "time": "19:36",
          "duration": "2",
          "person": "莫婷",
          "detail": ""
        },
        {
          "id": "s-impromptu",
          "title": "二、即兴演讲",
          "kind": "section"
        },
        {
          "id": "i-impromptu-rule",
          "title": "即兴主持介绍规则",
          "kind": "item",
          "time": "19:38",
          "duration": "2",
          "person": "Venus斯敏",
          "detail": ""
        },
        {
          "id": "i-impromptu",
          "title": "即兴演讲",
          "kind": "item",
          "time": "19:40",
          "duration": "16",
          "person": "全员",
          "detail": "",
          "durationNote": "2min/人"
        },
        {
          "id": "s-prepared",
          "title": "三、精心演讲环节",
          "kind": "section"
        },
        {
          "id": "i-prepared-intro",
          "title": "总主持人介绍本环节+串场",
          "kind": "item",
          "time": "19:56",
          "duration": "2",
          "person": "Venus斯敏",
          "detail": ""
        },
        {
          "id": "i-speech-1",
          "title": "《我们看见的，是不是真相？》自由演讲",
          "kind": "item",
          "time": "19:58",
          "duration": "7",
          "person": "莫婷",
          "detail": "自由演讲"
        },
        {
          "id": "i-guests",
          "title": "来宾介绍",
          "kind": "item",
          "time": "20:05",
          "duration": "5",
          "person": "莫婷",
          "detail": ""
        },
        {
          "id": "s-feedback",
          "title": "四、茶歇&会议反馈环节",
          "kind": "section"
        },
        {
          "id": "i-break",
          "title": "茶歇+大合照",
          "kind": "item",
          "time": "20:10",
          "duration": "5",
          "person": "全场人员",
          "detail": ""
        },
        {
          "id": "i-feedback-intro",
          "title": "总主持人介绍本环节+串场",
          "kind": "item",
          "time": "20:15",
          "duration": "2",
          "person": "Venus斯敏",
          "detail": ""
        },
        {
          "id": "i-impromptu-eval",
          "title": "即兴点评",
          "kind": "item",
          "time": "20:17",
          "duration": "8",
          "person": "燕微",
          "detail": ""
        },
        {
          "id": "i-eval-1",
          "title": "备稿点评 -《我们看见的，是不是真相？》",
          "kind": "item",
          "time": "20:25",
          "duration": "3",
          "person": "Venus斯敏",
          "detail": ""
        },
        {
          "id": "i-timer-report",
          "title": "时间官报告",
          "kind": "item",
          "time": "20:28",
          "duration": "3",
          "person": "莫婷",
          "detail": ""
        },
        {
          "id": "i-vote",
          "title": "电子投票",
          "kind": "item",
          "time": "20:31",
          "duration": "2",
          "person": "Venus斯敏",
          "detail": ""
        },
        {
          "id": "i-general-eval",
          "title": "总点评",
          "kind": "item",
          "time": "20:33",
          "duration": "8",
          "person": "燕微",
          "detail": ""
        },
        {
          "id": "s-share",
          "title": "五、分享环节",
          "kind": "section"
        },
        {
          "id": "i-award",
          "title": "颁奖&真情分享",
          "kind": "item",
          "time": "20:41",
          "duration": "5",
          "person": "燕微",
          "detail": ""
        },
        {
          "id": "i-close",
          "title": "主席总结本期活动，结束会议",
          "kind": "item",
          "time": "20:46",
          "duration": "1",
          "person": "燕微",
          "detail": ""
        }
      ],
      "officers": "President 会长：Jessica\nVPE 教育副会长：史迪仔\nVPM 会员副会长：燕微\nVPPR 公关副会长：斯敏Venus\nSecretary 秘书长：女侠\nTreasurer 财务官：聪聪\nSAA 接待官：女侠\nIPP 前主席：燕微",
      "clubNameEnglish": "Changyan Mandarin International Toastmasters Club"
    };
    const info = {
      id: "issue-801",
      name: "第 801 期 · 深圳人眼中的世界",
      description: "含当期会议信息、完整议程、负责人和新一届团队。",
      itemCount: example.items.filter(item => item.kind === "item").length
    };
    function getDefaultData() {
      return { ...base.getDefaultData(), ...JSON.parse(JSON.stringify(example)) };
    }
    const matches = key => key === info.id || key === info.name;
    return {
      ...base,
      DEFAULT_OFFICERS: officers,
      LEGACY_DEFAULT_OFFICERS: [...base.LEGACY_DEFAULT_OFFICERS, base.DEFAULT_OFFICERS],
      getDefaultData,
      listTemplates: () => [{ ...info }, ...base.listTemplates()],
      getTemplate: key => matches(key) ? { ...info, data: getDefaultData() } : base.getTemplate(key),
      getTemplateSkeleton(key) {
        if (!matches(key)) return base.getTemplateSkeleton(key);
        const { items, startTime, endTime } = getDefaultData();
        return { ...info, items, startTime, endTime };
      }
    };
  }
  root.Changyan801 = changyan801;
  if (typeof module === "object" && module.exports) module.exports = changyan801;
})(globalThis);
