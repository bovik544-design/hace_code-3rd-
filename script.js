function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
import { c as _c } from "react/compiler-runtime";
import React, { useState, useEffect } from 'react';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function App() {
  var $ = _c(97);
  var t0;
  if ($[0] === Symbol["for"]("react.memo_cache_sentinel")) {
    t0 = [];
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  var _useState = useState(t0),
    _useState2 = _slicedToArray(_useState, 2),
    tasks = _useState2[0],
    setTasks = _useState2[1];
  var _useState3 = useState(""),
    _useState4 = _slicedToArray(_useState3, 2),
    taskText = _useState4[0],
    setTaskText = _useState4[1];
  var _useState5 = useState(false),
    _useState6 = _slicedToArray(_useState5, 2),
    darkMode = _useState6[0],
    setDarkMode = _useState6[1];
  var t1;
  var t2;
  if ($[1] === Symbol["for"]("react.memo_cache_sentinel")) {
    t1 = function t1() {
      var saved = localStorage.getItem("tasks");
      if (saved) {
        setTasks(JSON.parse(saved));
      }
    };
    t2 = [];
    $[1] = t1;
    $[2] = t2;
  } else {
    t1 = $[1];
    t2 = $[2];
  }
  useEffect(t1, t2);
  var t3;
  var t4;
  if ($[3] !== tasks) {
    t3 = function t3() {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    };
    t4 = [tasks];
    $[3] = tasks;
    $[4] = t3;
    $[5] = t4;
  } else {
    t3 = $[4];
    t4 = $[5];
  }
  useEffect(t3, t4);
  var t5;
  if ($[6] === Symbol["for"]("react.memo_cache_sentinel")) {
    t5 = [];
    $[6] = t5;
  } else {
    t5 = $[6];
  }
  useEffect(_temp, t5);
  var t6;
  if ($[7] !== taskText || $[8] !== tasks) {
    t6 = function t6() {
      if (taskText.trim()) {
        setTasks([].concat(_toConsumableArray(tasks), [{
          id: Date.now(),
          text: taskText,
          completed: false
        }]));
        setTaskText("");
      }
    };
    $[7] = taskText;
    $[8] = tasks;
    $[9] = t6;
  } else {
    t6 = $[9];
  }
  var addTask = t6;
  var t7;
  if ($[10] !== tasks) {
    t7 = function t7(id) {
      setTasks(tasks.map(function (task) {
        return task.id === id ? _objectSpread(_objectSpread({}, task), {}, {
          completed: !task.completed
        }) : task;
      }));
    };
    $[10] = tasks;
    $[11] = t7;
  } else {
    t7 = $[11];
  }
  var toggleTask = t7;
  var t8;
  if ($[12] !== tasks) {
    t8 = function t8(id_0) {
      setTasks(tasks.filter(function (task_0) {
        return task_0.id !== id_0;
      }));
    };
    $[12] = tasks;
    $[13] = t8;
  } else {
    t8 = $[13];
  }
  var deleteTask = t8;
  var t9;
  if ($[14] === Symbol["for"]("react.memo_cache_sentinel")) {
    t9 = [];
    $[14] = t9;
  } else {
    t9 = $[14];
  }
  useEffect(_temp2, t9);
  var t10 = darkMode ? "#1a1a2e" : "#f0f2f5";
  var t11;
  if ($[15] !== t10) {
    t11 = {
      minHeight: "100vh",
      background: t10,
      padding: "20px",
      fontFamily: "system-ui, -apple-system, sans-serif"
    };
    $[15] = t10;
    $[16] = t11;
  } else {
    t11 = $[16];
  }
  var t12;
  var t13;
  if ($[17] === Symbol["for"]("react.memo_cache_sentinel")) {
    t12 = {
      maxWidth: "600px",
      margin: "0 auto"
    };
    t13 = {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "20px"
    };
    $[17] = t12;
    $[18] = t13;
  } else {
    t12 = $[17];
    t13 = $[18];
  }
  var t14 = darkMode ? "#eee" : "#333";
  var t15;
  if ($[19] !== t14) {
    t15 = /*#__PURE__*/_jsx("h1", {
      style: {
        color: t14
      },
      children: "\u2705 My Tasks"
    });
    $[19] = t14;
    $[20] = t15;
  } else {
    t15 = $[20];
  }
  var t16;
  if ($[21] !== darkMode) {
    t16 = function t16() {
      return setDarkMode(!darkMode);
    };
    $[21] = darkMode;
    $[22] = t16;
  } else {
    t16 = $[22];
  }
  var t17 = darkMode ? "#eee" : "#333";
  var t18 = darkMode ? "#333" : "#eee";
  var t19;
  if ($[23] !== t17 || $[24] !== t18) {
    t19 = {
      background: t17,
      color: t18,
      border: "none",
      borderRadius: "30px",
      padding: "10px 20px",
      cursor: "pointer"
    };
    $[23] = t17;
    $[24] = t18;
    $[25] = t19;
  } else {
    t19 = $[25];
  }
  var t20 = darkMode ? "\u2600\uFE0F" : "\uD83C\uDF19";
  var t21;
  if ($[26] !== t16 || $[27] !== t19 || $[28] !== t20) {
    t21 = /*#__PURE__*/_jsx("button", {
      onClick: t16,
      style: t19,
      children: t20
    });
    $[26] = t16;
    $[27] = t19;
    $[28] = t20;
    $[29] = t21;
  } else {
    t21 = $[29];
  }
  var t22;
  if ($[30] !== t15 || $[31] !== t21) {
    t22 = /*#__PURE__*/_jsxs("div", {
      style: t13,
      children: [t15, t21]
    });
    $[30] = t15;
    $[31] = t21;
    $[32] = t22;
  } else {
    t22 = $[32];
  }
  var t23 = darkMode ? "#2a2a3e" : "#fff";
  var t24;
  if ($[33] !== t23) {
    t24 = {
      background: t23,
      borderRadius: "12px",
      padding: "10px",
      marginBottom: "20px",
      textAlign: "center",
      minHeight: "90px"
    };
    $[33] = t23;
    $[34] = t24;
  } else {
    t24 = $[34];
  }
  var t25;
  if ($[35] === Symbol["for"]("react.memo_cache_sentinel")) {
    t25 = /*#__PURE__*/_jsx("ins", {
      className: "adsbygoogle",
      style: {
        display: "block"
      },
      "data-ad-client": "ca-pub-XXXXXXXXXXXXXXXX",
      "data-ad-slot": "XXXXXXXXXX",
      "data-ad-format": "auto",
      "data-full-width-responsive": "true"
    });
    $[35] = t25;
  } else {
    t25 = $[35];
  }
  var t26 = darkMode ? "#888" : "#999";
  var t27;
  if ($[36] !== t26) {
    t27 = /*#__PURE__*/_jsx("small", {
      style: {
        color: t26
      },
      children: "Advertisement"
    });
    $[36] = t26;
    $[37] = t27;
  } else {
    t27 = $[37];
  }
  var t28;
  if ($[38] !== t24 || $[39] !== t27) {
    t28 = /*#__PURE__*/_jsxs("div", {
      style: t24,
      children: [t25, t27]
    });
    $[38] = t24;
    $[39] = t27;
    $[40] = t28;
  } else {
    t28 = $[40];
  }
  var t29;
  if ($[41] === Symbol["for"]("react.memo_cache_sentinel")) {
    t29 = {
      display: "flex",
      gap: "10px",
      marginBottom: "20px"
    };
    $[41] = t29;
  } else {
    t29 = $[41];
  }
  var t30;
  if ($[42] === Symbol["for"]("react.memo_cache_sentinel")) {
    t30 = function t30(e_0) {
      return setTaskText(e_0.target.value);
    };
    $[42] = t30;
  } else {
    t30 = $[42];
  }
  var t31;
  if ($[43] !== addTask) {
    t31 = function t31(e_1) {
      return e_1.key === "Enter" && addTask();
    };
    $[43] = addTask;
    $[44] = t31;
  } else {
    t31 = $[44];
  }
  var t32 = darkMode ? "#2a2a3e" : "white";
  var t33 = darkMode ? "#eee" : "#333";
  var t34;
  if ($[45] !== t32 || $[46] !== t33) {
    t34 = {
      flex: 1,
      padding: "15px",
      fontSize: "1rem",
      border: "none",
      borderRadius: "12px",
      background: t32,
      color: t33,
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
    };
    $[45] = t32;
    $[46] = t33;
    $[47] = t34;
  } else {
    t34 = $[47];
  }
  var t35;
  if ($[48] !== t31 || $[49] !== t34 || $[50] !== taskText) {
    t35 = /*#__PURE__*/_jsx("input", {
      type: "text",
      value: taskText,
      onChange: t30,
      onKeyPress: t31,
      placeholder: "Write a task...",
      style: t34
    });
    $[48] = t31;
    $[49] = t34;
    $[50] = taskText;
    $[51] = t35;
  } else {
    t35 = $[51];
  }
  var t36;
  if ($[52] === Symbol["for"]("react.memo_cache_sentinel")) {
    t36 = {
      padding: "15px 25px",
      background: "#4CAF50",
      color: "white",
      border: "none",
      borderRadius: "12px",
      fontSize: "1rem",
      fontWeight: "bold",
      cursor: "pointer"
    };
    $[52] = t36;
  } else {
    t36 = $[52];
  }
  var t37;
  if ($[53] !== addTask) {
    t37 = /*#__PURE__*/_jsx("button", {
      onClick: addTask,
      style: t36,
      children: "Add \u2795"
    });
    $[53] = addTask;
    $[54] = t37;
  } else {
    t37 = $[54];
  }
  var t38;
  if ($[55] !== t35 || $[56] !== t37) {
    t38 = /*#__PURE__*/_jsxs("div", {
      style: t29,
      children: [t35, t37]
    });
    $[55] = t35;
    $[56] = t37;
    $[57] = t38;
  } else {
    t38 = $[57];
  }
  var t39 = darkMode ? "#2a2a3e" : "white";
  var t40;
  if ($[58] !== t39) {
    t40 = {
      background: t39,
      borderRadius: "16px",
      padding: "5px 0",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
    };
    $[58] = t39;
    $[59] = t40;
  } else {
    t40 = $[59];
  }
  var t41;
  if ($[60] !== darkMode || $[61] !== deleteTask || $[62] !== tasks || $[63] !== toggleTask) {
    t41 = tasks.length === 0 ? /*#__PURE__*/_jsx("p", {
      style: {
        textAlign: "center",
        color: darkMode ? "#888" : "#999",
        padding: "40px"
      },
      children: "\u2728 No tasks yet. Add one above!"
    }) : tasks.map(function (task_1) {
      return /*#__PURE__*/_jsxs("div", {
        style: {
          display: "flex",
          alignItems: "center",
          padding: "15px 20px",
          borderBottom: darkMode ? "1px solid #3a3a4e" : "1px solid #eee"
        },
        children: [/*#__PURE__*/_jsx("input", {
          type: "checkbox",
          checked: task_1.completed,
          onChange: function onChange() {
            return toggleTask(task_1.id);
          },
          style: {
            width: "24px",
            height: "24px",
            marginRight: "15px",
            cursor: "pointer"
          }
        }), /*#__PURE__*/_jsx("span", {
          style: {
            flex: 1,
            textDecoration: task_1.completed ? "line-through" : "none",
            color: darkMode ? task_1.completed ? "#888" : "#eee" : task_1.completed ? "#aaa" : "#333",
            fontSize: "1.1rem"
          },
          children: task_1.text
        }), /*#__PURE__*/_jsx("button", {
          onClick: function onClick() {
            return deleteTask(task_1.id);
          },
          style: {
            background: "#ff4757",
            color: "white",
            border: "none",
            borderRadius: "8px",
            padding: "8px 12px",
            cursor: "pointer"
          },
          children: "\uD83D\uDDD1\uFE0F"
        })]
      }, task_1.id);
    });
    $[60] = darkMode;
    $[61] = deleteTask;
    $[62] = tasks;
    $[63] = toggleTask;
    $[64] = t41;
  } else {
    t41 = $[64];
  }
  var t42;
  if ($[65] !== t40 || $[66] !== t41) {
    t42 = /*#__PURE__*/_jsx("div", {
      style: t40,
      children: t41
    });
    $[65] = t40;
    $[66] = t41;
    $[67] = t42;
  } else {
    t42 = $[67];
  }
  var t43;
  if ($[68] === Symbol["for"]("react.memo_cache_sentinel")) {
    t43 = {
      marginTop: "20px",
      textAlign: "center"
    };
    $[68] = t43;
  } else {
    t43 = $[68];
  }
  var t44 = darkMode ? "#666" : "#999";
  var t45;
  if ($[69] !== t44) {
    t45 = {
      color: t44,
      fontSize: "0.9rem"
    };
    $[69] = t44;
    $[70] = t45;
  } else {
    t45 = $[70];
  }
  var t46;
  if ($[71] !== tasks) {
    t46 = tasks.filter(_temp3);
    $[71] = tasks;
    $[72] = t46;
  } else {
    t46 = $[72];
  }
  var t47 = t46.length;
  var t48;
  if ($[73] !== tasks) {
    t48 = tasks.filter(_temp4);
    $[73] = tasks;
    $[74] = t48;
  } else {
    t48 = $[74];
  }
  var t49;
  if ($[75] !== t45 || $[76] !== t46.length || $[77] !== t48.length) {
    t49 = /*#__PURE__*/_jsx("div", {
      style: t43,
      children: /*#__PURE__*/_jsxs("p", {
        style: t45,
        children: [t47, " tasks left \u2022 ", t48.length, " done"]
      })
    });
    $[75] = t45;
    $[76] = t46.length;
    $[77] = t48.length;
    $[78] = t49;
  } else {
    t49 = $[78];
  }
  var t50 = darkMode ? "#2a2a3e" : "#fff";
  var t51;
  if ($[79] !== t50) {
    t51 = {
      background: t50,
      borderRadius: "12px",
      padding: "10px",
      marginTop: "20px",
      textAlign: "center",
      minHeight: "90px"
    };
    $[79] = t50;
    $[80] = t51;
  } else {
    t51 = $[80];
  }
  var t52;
  if ($[81] === Symbol["for"]("react.memo_cache_sentinel")) {
    t52 = /*#__PURE__*/_jsx("ins", {
      className: "adsbygoogle",
      style: {
        display: "block"
      },
      "data-ad-client": "ca-pub-XXXXXXXXXXXXXXXX",
      "data-ad-slot": "XXXXXXXXXX",
      "data-ad-format": "auto",
      "data-full-width-responsive": "true"
    });
    $[81] = t52;
  } else {
    t52 = $[81];
  }
  var t53 = darkMode ? "#888" : "#999";
  var t54;
  if ($[82] !== t53) {
    t54 = /*#__PURE__*/_jsx("small", {
      style: {
        color: t53
      },
      children: "Advertisement"
    });
    $[82] = t53;
    $[83] = t54;
  } else {
    t54 = $[83];
  }
  var t55;
  if ($[84] !== t51 || $[85] !== t54) {
    t55 = /*#__PURE__*/_jsxs("div", {
      style: t51,
      children: [t52, t54]
    });
    $[84] = t51;
    $[85] = t54;
    $[86] = t55;
  } else {
    t55 = $[86];
  }
  var t56;
  if ($[87] !== t22 || $[88] !== t28 || $[89] !== t38 || $[90] !== t42 || $[91] !== t49 || $[92] !== t55) {
    t56 = /*#__PURE__*/_jsxs("div", {
      style: t12,
      children: [t22, t28, t38, t42, t49, t55]
    });
    $[87] = t22;
    $[88] = t28;
    $[89] = t38;
    $[90] = t42;
    $[91] = t49;
    $[92] = t55;
    $[93] = t56;
  } else {
    t56 = $[93];
  }
  var t57;
  if ($[94] !== t11 || $[95] !== t56) {
    t57 = /*#__PURE__*/_jsx("div", {
      style: t11,
      children: t56
    });
    $[94] = t11;
    $[95] = t56;
    $[96] = t57;
  } else {
    t57 = $[96];
  }
  return t57;
}
function _temp4(t_0) {
  return t_0.completed;
}
function _temp3(t) {
  return !t.completed;
}
function _temp2() {
  ;
  try {
    if (window.adsbygoogle) {
      window.adsbygoogle.push({});
    }
  } catch (t0) {
    var e = t0;
    console.log("Ad error:", e);
  }
}
function _temp() {
  var script = document.createElement("script");
  script.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js";
  script.async = true;
  script.crossOrigin = "anonymous";
  document.head.appendChild(script);
  return function () {
    document.head.removeChild(script);
  };
}