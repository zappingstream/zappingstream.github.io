/**
 * App version: 1.0.0
 * SDK version: 5.5.7
 * CLI version: 2.14.2
 * 
 * Generated: Thu, 24 Dec 2026 15:28:37 GMT
 */

var APP_com_domain_app_ZappingStream = (function () {
  'use strict';

  function _arrayLikeToArray(r, a) {
    (null == a || a > r.length) && (a = r.length);
    for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
    return n;
  }
  function _arrayWithHoles(r) {
    if (Array.isArray(r)) return r;
  }
  function _arrayWithoutHoles(r) {
    if (Array.isArray(r)) return _arrayLikeToArray(r);
  }
  function _assertThisInitialized(e) {
    if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e;
  }
  function asyncGeneratorStep(n, t, e, r, o, a, c) {
    try {
      var i = n[a](c),
        u = i.value;
    } catch (n) {
      return void e(n);
    }
    i.done ? t(u) : Promise.resolve(u).then(r, o);
  }
  function _asyncToGenerator(n) {
    return function () {
      var t = this,
        e = arguments;
      return new Promise(function (r, o) {
        var a = n.apply(t, e);
        function _next(n) {
          asyncGeneratorStep(a, r, o, _next, _throw, "next", n);
        }
        function _throw(n) {
          asyncGeneratorStep(a, r, o, _next, _throw, "throw", n);
        }
        _next(void 0);
      });
    };
  }
  function _callSuper(t, o, e) {
    return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e));
  }
  function _classCallCheck(a, n) {
    if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
  }
  function _construct(t, e, r) {
    if (_isNativeReflectConstruct()) return Reflect.construct.apply(null, arguments);
    var o = [null];
    o.push.apply(o, e);
    var p = new (t.bind.apply(t, o))();
    return r && _setPrototypeOf(p, r.prototype), p;
  }
  function _defineProperties(e, r) {
    for (var t = 0; t < r.length; t++) {
      var o = r[t];
      o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o);
    }
  }
  function _createClass(e, r, t) {
    return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
      writable: !1
    }), e;
  }
  function _createForOfIteratorHelper(r, e) {
    var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (!t) {
      if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) {
        t && (r = t);
        var n = 0,
          F = function () {};
        return {
          s: F,
          n: function () {
            return n >= r.length ? {
              done: !0
            } : {
              done: !1,
              value: r[n++]
            };
          },
          e: function (r) {
            throw r;
          },
          f: F
        };
      }
      throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    var o,
      a = !0,
      u = !1;
    return {
      s: function () {
        t = t.call(r);
      },
      n: function () {
        var r = t.next();
        return a = r.done, r;
      },
      e: function (r) {
        u = !0, o = r;
      },
      f: function () {
        try {
          a || null == t.return || t.return();
        } finally {
          if (u) throw o;
        }
      }
    };
  }
  function _defineProperty(e, r, t) {
    return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
      value: t,
      enumerable: !0,
      configurable: !0,
      writable: !0
    }) : e[r] = t, e;
  }
  function _get() {
    return _get = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function (e, t, r) {
      var p = _superPropBase(e, t);
      if (p) {
        var n = Object.getOwnPropertyDescriptor(p, t);
        return n.get ? n.get.call(arguments.length < 3 ? e : r) : n.value;
      }
    }, _get.apply(null, arguments);
  }
  function _getPrototypeOf(t) {
    return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) {
      return t.__proto__ || Object.getPrototypeOf(t);
    }, _getPrototypeOf(t);
  }
  function _inherits(t, e) {
    if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
    t.prototype = Object.create(e && e.prototype, {
      constructor: {
        value: t,
        writable: !0,
        configurable: !0
      }
    }), Object.defineProperty(t, "prototype", {
      writable: !1
    }), e && _setPrototypeOf(t, e);
  }
  function _isNativeFunction(t) {
    try {
      return -1 !== Function.toString.call(t).indexOf("[native code]");
    } catch (n) {
      return "function" == typeof t;
    }
  }
  function _isNativeReflectConstruct() {
    try {
      var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
    } catch (t) {}
    return (_isNativeReflectConstruct = function () {
      return !!t;
    })();
  }
  function _iterableToArray(r) {
    if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r);
  }
  function _iterableToArrayLimit(r, l) {
    var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (null != t) {
      var e,
        n,
        i,
        u,
        a = [],
        f = !0,
        o = !1;
      try {
        if (i = (t = t.call(r)).next, 0 === l) {
          if (Object(t) !== t) return;
          f = !1;
        } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
      } catch (r) {
        o = !0, n = r;
      } finally {
        try {
          if (!f && null != t.return && (u = t.return(), Object(u) !== u)) return;
        } finally {
          if (o) throw n;
        }
      }
      return a;
    }
  }
  function _nonIterableRest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  function _nonIterableSpread() {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  function ownKeys(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var o = Object.getOwnPropertySymbols(e);
      r && (o = o.filter(function (r) {
        return Object.getOwnPropertyDescriptor(e, r).enumerable;
      })), t.push.apply(t, o);
    }
    return t;
  }
  function _objectSpread2(e) {
    for (var r = 1; r < arguments.length; r++) {
      var t = null != arguments[r] ? arguments[r] : {};
      r % 2 ? ownKeys(Object(t), !0).forEach(function (r) {
        _defineProperty(e, r, t[r]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) {
        Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
      });
    }
    return e;
  }
  function _possibleConstructorReturn(t, e) {
    if (e && ("object" == typeof e || "function" == typeof e)) return e;
    if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
    return _assertThisInitialized(t);
  }
  function _regenerator() {
    /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
    var e,
      t,
      r = "function" == typeof Symbol ? Symbol : {},
      n = r.iterator || "@@iterator",
      o = r.toStringTag || "@@toStringTag";
    function i(r, n, o, i) {
      var c = n && n.prototype instanceof Generator ? n : Generator,
        u = Object.create(c.prototype);
      return _regeneratorDefine(u, "_invoke", function (r, n, o) {
        var i,
          c,
          u,
          f = 0,
          p = o || [],
          y = !1,
          G = {
            p: 0,
            n: 0,
            v: e,
            a: d,
            f: d.bind(e, 4),
            d: function (t, r) {
              return i = t, c = 0, u = e, G.n = r, a;
            }
          };
        function d(r, n) {
          for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) {
            var o,
              i = p[t],
              d = G.p,
              l = i[2];
            r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0));
          }
          if (o || r > 1) return a;
          throw y = !0, n;
        }
        return function (o, p, l) {
          if (f > 1) throw TypeError("Generator is already running");
          for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) {
            i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u);
            try {
              if (f = 2, i) {
                if (c || (o = "next"), t = i[o]) {
                  if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object");
                  if (!t.done) return t;
                  u = t.value, c < 2 && (c = 0);
                } else 1 === c && (t = i.return) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1);
                i = e;
              } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break;
            } catch (t) {
              i = e, c = 1, u = t;
            } finally {
              f = 1;
            }
          }
          return {
            value: t,
            done: y
          };
        };
      }(r, o, i), !0), u;
    }
    var a = {};
    function Generator() {}
    function GeneratorFunction() {}
    function GeneratorFunctionPrototype() {}
    t = Object.getPrototypeOf;
    var c = [][n] ? t(t([][n]())) : (_regeneratorDefine(t = {}, n, function () {
        return this;
      }), t),
      u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c);
    function f(e) {
      return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e;
    }
    return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine(u), _regeneratorDefine(u, o, "Generator"), _regeneratorDefine(u, n, function () {
      return this;
    }), _regeneratorDefine(u, "toString", function () {
      return "[object Generator]";
    }), (_regenerator = function () {
      return {
        w: i,
        m: f
      };
    })();
  }
  function _regeneratorDefine(e, r, n, t) {
    var i = Object.defineProperty;
    try {
      i({}, "", {});
    } catch (e) {
      i = 0;
    }
    _regeneratorDefine = function (e, r, n, t) {
      function o(r, n) {
        _regeneratorDefine(e, r, function (e) {
          return this._invoke(r, n, e);
        });
      }
      r ? i ? i(e, r, {
        value: n,
        enumerable: !t,
        configurable: !t,
        writable: !t
      }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2));
    }, _regeneratorDefine(e, r, n, t);
  }
  function _setPrototypeOf(t, e) {
    return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) {
      return t.__proto__ = e, t;
    }, _setPrototypeOf(t, e);
  }
  function _slicedToArray(r, e) {
    return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
  }
  function _superPropBase(t, o) {
    for (; !{}.hasOwnProperty.call(t, o) && null !== (t = _getPrototypeOf(t)););
    return t;
  }
  function _superPropGet(t, o, e, r) {
    var p = _get(_getPrototypeOf(1 & r ? t.prototype : t), o, e);
    return 2 & r && "function" == typeof p ? function (t) {
      return p.apply(e, t);
    } : p;
  }
  function _toConsumableArray(r) {
    return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread();
  }
  function _toPrimitive(t, r) {
    if ("object" != typeof t || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
      var i = e.call(t, r || "default");
      if ("object" != typeof i) return i;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
  }
  function _toPropertyKey(t) {
    var i = _toPrimitive(t, "string");
    return "symbol" == typeof i ? i : i + "";
  }
  function _typeof(o) {
    "@babel/helpers - typeof";

    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
      return typeof o;
    } : function (o) {
      return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
    }, _typeof(o);
  }
  function _unsupportedIterableToArray(r, a) {
    if (r) {
      if ("string" == typeof r) return _arrayLikeToArray(r, a);
      var t = {}.toString.call(r).slice(8, -1);
      return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
    }
  }
  function _wrapNativeSuper(t) {
    var r = "function" == typeof Map ? new Map() : void 0;
    return _wrapNativeSuper = function (t) {
      if (null === t || !_isNativeFunction(t)) return t;
      if ("function" != typeof t) throw new TypeError("Super expression must either be null or a function");
      if (void 0 !== r) {
        if (r.has(t)) return r.get(t);
        r.set(t, Wrapper);
      }
      function Wrapper() {
        return _construct(t, arguments, _getPrototypeOf(this).constructor);
      }
      return Wrapper.prototype = Object.create(t.prototype, {
        constructor: {
          value: Wrapper,
          enumerable: !1,
          writable: !0,
          configurable: !0
        }
      }), _setPrototypeOf(Wrapper, t);
    }, _wrapNativeSuper(t);
  }

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */

  var settings = {};
  var subscribers = {};
  var initSettings = function initSettings(appSettings, platformSettings) {
    settings['app'] = appSettings;
    settings['platform'] = platformSettings;
    settings['user'] = {};
  };
  var publish = function publish(key, value) {
    subscribers[key] && subscribers[key].forEach(function (subscriber) {
      return subscriber(value);
    });
  };
  var dotGrab = function dotGrab() {
    var obj = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    var key = arguments.length > 1 ? arguments[1] : undefined;
    if (obj === null) return undefined;
    var keys = key.split('.');
    for (var i = 0; i < keys.length; i++) {
      obj = obj[keys[i]] = obj[keys[i]] !== undefined ? obj[keys[i]] : {};
    }
    return _typeof(obj) === 'object' && obj !== null ? Object.keys(obj).length ? obj : undefined : obj;
  };
  var Settings$1 = {
    get: function get(type, key) {
      var fallback = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : undefined;
      var val = dotGrab(settings[type], key);
      return val !== undefined ? val : fallback;
    },
    has: function has(type, key) {
      return !!this.get(type, key);
    },
    set: function set(key, value) {
      settings['user'][key] = value;
      publish(key, value);
    },
    subscribe: function subscribe(key, callback) {
      subscribers[key] = subscribers[key] || [];
      subscribers[key].push(callback);
    },
    unsubscribe: function unsubscribe(key, callback) {
      if (callback) {
        var index = subscribers[key] && subscribers[key].findIndex(function (cb) {
          return cb === callback;
        });
        index > -1 && subscribers[key].splice(index, 1);
      } else {
        if (key in subscribers) {
          subscribers[key] = [];
        }
      }
    },
    clearSubscribers: function clearSubscribers() {
      var _iterator = _createForOfIteratorHelper(Object.getOwnPropertyNames(subscribers)),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var key = _step.value;
          delete subscribers[key];
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
    }
  };

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  var prepLog = function prepLog(type, args) {
    var colors = {
      Info: 'green',
      Debug: 'gray',
      Warn: 'orange',
      Error: 'red'
    };
    args = Array.from(args);
    return ['%c' + (args.length > 1 && typeof args[0] === 'string' ? args.shift() : type), 'background-color: ' + colors[type] + '; color: white; padding: 2px 4px; border-radius: 2px', args];
  };
  var Log$1 = {
    info: function info() {
      Settings$1.get('platform', 'log') && console.log.apply(console, prepLog('Info', arguments));
    },
    debug: function debug() {
      Settings$1.get('platform', 'log') && console.debug.apply(console, prepLog('Debug', arguments));
    },
    error: function error() {
      Settings$1.get('platform', 'log') && console.error.apply(console, prepLog('Error', arguments));
    },
    warn: function warn() {
      Settings$1.get('platform', 'log') && console.warn.apply(console, prepLog('Warn', arguments));
    }
  };

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */

  var Lightning$1 = window.lng;

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */

  var ColorShift = /*#__PURE__*/function (_Lightning$shaders$We) {
    function ColorShift() {
      _classCallCheck(this, ColorShift);
      return _callSuper(this, ColorShift, arguments);
    }
    _inherits(ColorShift, _Lightning$shaders$We);
    return _createClass(ColorShift, [{
      key: "brightness",
      set: function set(v) {
        this._brightness = (v - 50) / 100;
        this.redraw();
      }
    }, {
      key: "contrast",
      set: function set(v) {
        this._contrast = (v + 50) / 100;
        this.redraw();
      }
    }, {
      key: "gamma",
      set: function set(v) {
        this._gamma = (v + 50) / 100;
        this.redraw();
      }
    }, {
      key: "setupUniforms",
      value: function setupUniforms(operation) {
        _superPropGet(ColorShift, "setupUniforms", this, 3)([operation]);
        var gl = this.gl;
        this._setUniform('colorAdjust', [this._brightness || 0.0, this._contrast || 1.0, this._gamma || 1.0], gl.uniform3fv);
      }
    }]);
  }(Lightning$1.shaders.WebGLDefaultShader);
  ColorShift.before = "\n    #ifdef GL_ES\n    # ifdef GL_FRAGMENT_PRECISION_HIGH\n    precision highp float;\n    # else\n    precision lowp float;\n    # endif\n    #endif\n        \n    varying vec2 vTextureCoord;\n    varying vec4 vColor;\n    uniform sampler2D uSampler;\n    uniform vec3 colorAdjust;\n    \n    const mat3 RGBtoOpponentMat = mat3(0.2814, -0.0971, -0.0930, 0.6938, 0.1458,-0.2529, 0.0638, -0.0250, 0.4665);\n    const mat3 OpponentToRGBMat = mat3(1.1677, 0.9014, 0.7214, -6.4315, 2.5970, 0.1257, -0.5044, 0.0159, 2.0517);    \n";
  ColorShift.after = "    \n    vec3 brightnessContrast(vec3 value, float brightness, float contrast)\n    {\n        return (value - 0.5) * contrast + 0.5 + brightness;\n    }   \n    \n    vec3 updateGamma(vec3 value, float param)\n    {\n        return vec3(pow(abs(value.r), param),pow(abs(value.g), param),pow(abs(value.b), param));\n    } \n       \n    void main(void){\n        vec4 fragColor = texture2D(uSampler, vTextureCoord);        \n        vec4 color = filter(fragColor) * vColor;       \n        \n        vec3 bc = brightnessContrast(color.rgb,colorAdjust[0],colorAdjust[1]);        \n        vec3 ga = updateGamma(bc.rgb, colorAdjust[2]);  \n              \n        gl_FragColor = vec4(ga.rgb, color.a);          \n    }    \n";

  var ProtanopiaShader = /*#__PURE__*/function (_ColorShift) {
    function ProtanopiaShader() {
      _classCallCheck(this, ProtanopiaShader);
      return _callSuper(this, ProtanopiaShader, arguments);
    }
    _inherits(ProtanopiaShader, _ColorShift);
    return _createClass(ProtanopiaShader);
  }(ColorShift);
  ProtanopiaShader.fragmentShaderSource = "\n    ".concat(ColorShift.before, "    \n    vec4 vision(vec4 color)\n    {\n        vec4 r = vec4( 0.20,  0.99, -0.19, 0.0);\n        vec4 g = vec4( 0.16,  0.79,  0.04, 0.0);\n        vec4 b = vec4( 0.01, -0.01,  1.00, 0.0);\n       \n        return vec4(dot(color, r), dot(color, g), dot(color, b), color.a);\t\n    }\n    \n    vec4 filter( vec4 color )\n    {   \n        vec3 opponentColor = RGBtoOpponentMat * vec3(color.r, color.g, color.b);\n        opponentColor.x -= opponentColor.y * 1.5; \n        vec3 rgbColor = OpponentToRGBMat * opponentColor;\n        return vision(vec4(rgbColor.r, rgbColor.g, rgbColor.b, color.a));      \n    }    \n    ").concat(ColorShift.after, " \n");

  var DeuteranopiaShader = /*#__PURE__*/function (_ColorShift) {
    function DeuteranopiaShader() {
      _classCallCheck(this, DeuteranopiaShader);
      return _callSuper(this, DeuteranopiaShader, arguments);
    }
    _inherits(DeuteranopiaShader, _ColorShift);
    return _createClass(DeuteranopiaShader);
  }(ColorShift);
  DeuteranopiaShader.fragmentShaderSource = "\n    ".concat(ColorShift.before, "\n    vec4 vision(vec4 color)\n    {\n        vec4 r = vec4( 0.43,  0.72, -0.15, 0.0 );\n        vec4 g = vec4( 0.34,  0.57,  0.09, 0.0 );\n        vec4 b = vec4(-0.02,  0.03,  1.00, 0.0 );\n       \n        return vec4(dot(color, r), dot(color, g), dot(color, b), color.a);\t\n    }\n       \n    vec4 filter( vec4 color )\n    {   \n        vec3 opponentColor = RGBtoOpponentMat * vec3(color.r, color.g, color.b);\n        opponentColor.x -= opponentColor.y * 1.5; \n        vec3 rgbColor = OpponentToRGBMat * opponentColor;\n        return vision(vec4(rgbColor.r, rgbColor.g, rgbColor.b, color.a));    \n    }\n    ").concat(ColorShift.after, "    \n");

  var TritanopiaShader = /*#__PURE__*/function (_ColorShift) {
    function TritanopiaShader() {
      _classCallCheck(this, TritanopiaShader);
      return _callSuper(this, TritanopiaShader, arguments);
    }
    _inherits(TritanopiaShader, _ColorShift);
    return _createClass(TritanopiaShader);
  }(ColorShift);
  TritanopiaShader.fragmentShaderSource = "\n    ".concat(ColorShift.before, "    \n    vec4 vision(vec4 color)\n    {\n        vec4 r = vec4( 0.97,  0.11, -0.08, 0.0 );\n        vec4 g = vec4( 0.02,  0.82,  0.16, 0.0 );\n        vec4 b = vec4(-0.06,  0.88,  0.18, 0.0 );\n       \n        return vec4(dot(color, r), dot(color, g), dot(color, b), color.a);\t\n    }   \n    \n    vec4 filter( vec4 color )\n    {   \n        vec3 opponentColor = RGBtoOpponentMat * vec3(color.r, color.g, color.b);\n        opponentColor.x -= ((3.0 * opponentColor.z) - opponentColor.y) * 0.25;\n        vec3 rgbColor = OpponentToRGBMat * opponentColor;\n        return vision(vec4(rgbColor.r, rgbColor.g, rgbColor.b, color.a));\n    }   \n    ").concat(ColorShift.after, " \n");

  var NeutralShader = /*#__PURE__*/function (_ColorShift) {
    function NeutralShader() {
      _classCallCheck(this, NeutralShader);
      return _callSuper(this, NeutralShader, arguments);
    }
    _inherits(NeutralShader, _ColorShift);
    return _createClass(NeutralShader);
  }(ColorShift);
  NeutralShader.fragmentShaderSource = "\n    ".concat(ColorShift.before, "\n    vec4 filter( vec4 color )\n    {\n        return color;\n    }\n    ").concat(ColorShift.after, "\n");

  var MonochromacyShader = /*#__PURE__*/function (_ColorShift) {
    function MonochromacyShader() {
      _classCallCheck(this, MonochromacyShader);
      return _callSuper(this, MonochromacyShader, arguments);
    }
    _inherits(MonochromacyShader, _ColorShift);
    return _createClass(MonochromacyShader);
  }(ColorShift);
  MonochromacyShader.fragmentShaderSource = "\n    ".concat(ColorShift.before, "\n    vec4 filter( vec4 color )\n    {   \n        float grey = dot(color.rgb, vec3(0.299, 0.587, 0.114));\n        return vec4(vec3(grey, grey, grey), 1.0 ); \n    }\n    ").concat(ColorShift.after, "\n");

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  var colorshiftShader = function colorshiftShader(type) {
    var shadersMap = {
      normal: NeutralShader,
      monochromacy: MonochromacyShader,
      deuteranopia: DeuteranopiaShader,
      tritanopia: TritanopiaShader,
      protanopia: ProtanopiaShader
    };
    type = typeof type === 'string' && type.toLowerCase() || null;
    return Object.keys(shadersMap).indexOf(type) > -1 ? shadersMap[type] : false;
  };

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */

  /* global SpeechSynthesisErrorEvent */
  function flattenStrings() {
    var series = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : [];
    var flattenedSeries = [];
    for (var i = 0; i < series.length; i++) {
      if (typeof series[i] === 'string' && !series[i].includes('PAUSE-')) {
        flattenedSeries.push(series[i]);
      } else {
        break;
      }
    }
    // add a "word boundary" to ensure the Announcer doesn't automatically try to
    // interpret strings that look like dates but are not actually dates
    // for example, if "Rising Sun" and "1993" are meant to be two separate lines,
    // when read together, "Sun 1993" is interpretted as "Sunday 1993"
    return [flattenedSeries.join(',\b ')].concat(series.slice(i));
  }
  function delay(pause) {
    return new Promise(function (resolve) {
      setTimeout(resolve, pause);
    });
  }

  /**
   * Speak a string
   *
   * @param {string} phrase Phrase to speak
   * @param {SpeechSynthesisUtterance[]} utterances An array which the new SpeechSynthesisUtterance instance representing this utterance will be appended
   * @return {Promise<void>} Promise resolved when the utterance has finished speaking, and rejected if there's an error
   */
  function speak(phrase, utterances) {
    var lang = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 'en-US';
    var synth = window.speechSynthesis;
    return new Promise(function (resolve, reject) {
      var utterance = new SpeechSynthesisUtterance(phrase);
      utterance.lang = lang;
      utterance.onend = function () {
        resolve();
      };
      utterance.onerror = function (e) {
        reject(e);
      };
      utterances.push(utterance);
      synth.speak(utterance);
    });
  }
  function speakSeries(series, lang) {
    var root = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : true;
    var synth = window.speechSynthesis;
    var remainingPhrases = flattenStrings(Array.isArray(series) ? series : [series]);
    var nestedSeriesResults = [];
    /*
      We hold this array of SpeechSynthesisUtterances in order to prevent them from being
      garbage collected prematurely on STB hardware which can cause the 'onend' events of
      utterances to not fire consistently.
    */
    var utterances = [];
    var active = true;
    var seriesChain = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var phrase, pause, totalRetries, retriesLeft, seriesResult, _seriesResult, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            _context.p = 0;
          case 1:
            if (!(active && remainingPhrases.length)) {
              _context.n = 21;
              break;
            }
            _context.n = 2;
            return Promise.resolve(remainingPhrases.shift());
          case 2:
            phrase = _context.v;
            if (active) {
              _context.n = 3;
              break;
            }
            return _context.a(3, 21);
          case 3:
            if (!(typeof phrase === 'string' && phrase.includes('PAUSE-'))) {
              _context.n = 5;
              break;
            }
            // Pause it
            pause = phrase.split('PAUSE-')[1] * 1000;
            if (isNaN(pause)) {
              pause = 0;
            }
            _context.n = 4;
            return delay(pause);
          case 4:
            _context.n = 20;
            break;
          case 5:
            if (!(typeof phrase === 'string' && phrase.length)) {
              _context.n = 17;
              break;
            }
            // Speak it
            totalRetries = 3;
            retriesLeft = totalRetries;
          case 6:
            if (!(active && retriesLeft > 0)) {
              _context.n = 16;
              break;
            }
            _context.p = 7;
            _context.n = 8;
            return speak(phrase, utterances, lang);
          case 8:
            retriesLeft = 0;
            _context.n = 15;
            break;
          case 9:
            _context.p = 9;
            _t = _context.v;
            if (!(_t instanceof SpeechSynthesisErrorEvent)) {
              _context.n = 14;
              break;
            }
            if (!(_t.error === 'network')) {
              _context.n = 11;
              break;
            }
            retriesLeft--;
            console.warn("Speech synthesis network error. Retries left: ".concat(retriesLeft));
            _context.n = 10;
            return delay(500 * (totalRetries - retriesLeft));
          case 10:
            _context.n = 13;
            break;
          case 11:
            if (!(_t.error === 'canceled' || _t.error === 'interrupted')) {
              _context.n = 12;
              break;
            }
            // Cancel or interrupt error (ignore)
            retriesLeft = 0;
            _context.n = 13;
            break;
          case 12:
            throw new Error("SpeechSynthesisErrorEvent: ".concat(_t.error));
          case 13:
            _context.n = 15;
            break;
          case 14:
            throw _t;
          case 15:
            _context.n = 6;
            break;
          case 16:
            _context.n = 20;
            break;
          case 17:
            if (!(typeof phrase === 'function')) {
              _context.n = 19;
              break;
            }
            seriesResult = speakSeries(phrase(), lang, false);
            nestedSeriesResults.push(seriesResult);
            _context.n = 18;
            return seriesResult.series;
          case 18:
            _context.n = 20;
            break;
          case 19:
            if (!Array.isArray(phrase)) {
              _context.n = 20;
              break;
            }
            // Speak it (recursively)
            _seriesResult = speakSeries(phrase, lang, false);
            nestedSeriesResults.push(_seriesResult);
            _context.n = 20;
            return _seriesResult.series;
          case 20:
            _context.n = 1;
            break;
          case 21:
            _context.p = 21;
            active = false;
            return _context.f(21);
          case 22:
            return _context.a(2);
        }
      }, _callee, null, [[7, 9], [0,, 21, 22]]);
    }))();
    return {
      series: seriesChain,
      get active() {
        return active;
      },
      append: function append(toSpeak) {
        remainingPhrases.push(toSpeak);
      },
      cancel: function cancel() {
        if (!active) {
          return;
        }
        if (root) {
          synth.cancel();
        }
        nestedSeriesResults.forEach(function (nestedSeriesResults) {
          nestedSeriesResults.cancel();
        });
        active = false;
      }
    };
  }
  var currentSeries;
  function SpeechEngine (toSpeak, lang) {
    currentSeries && currentSeries.cancel();
    currentSeries = speakSeries(toSpeak, lang);
    return currentSeries;
  }

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *
   * Code from: https://github.com/jashkenas/underscore is
   * Copyright (c) 2009-2022 Jeremy Ashkenas, Julian Gonggrijp, and DocumentCloud and Investigative Reporters & Editors
   * Licensed under the MIT License based off:
   * http://unscriptable.com/2009/03/20/debouncing-javascript-methods/ which is:
   * Copyright (c) 2007-2009 unscriptable.com and John M. Hann
   * Licensed under the MIT License (with X11 advertising exception)
   */

  function getElmName(elm) {
    return elm.ref || elm.constructor.name;
  }

  /**
   * Returns a function, that, as long as it continues to be invoked, will not
   * be triggered. The function will be called after it stops being called for
   * N milliseconds. If `immediate` is passed, trigger the function on the
   * leading edge, instead of the trailing. The function also has a property 'clear'
   * that is a function which will clear the timer to prevent previously scheduled executions.
   *
   * @source underscore.js
   * @see http://unscriptable.com/2009/03/20/debouncing-javascript-methods/
   * @param {Function} function to wrap
   * @param {Number} timeout in ms (`100`)
   * @param {Boolean} whether to execute at the beginning (`false`)
   * @api public
   */
  function debounce(func, wait, immediate) {
    var timeout, args, context, timestamp, result;
    if (null == wait) wait = 100;
    function later() {
      var last = Date.now() - timestamp;
      if (last < wait && last >= 0) {
        timeout = setTimeout(later, wait - last);
      } else {
        timeout = null;
        if (!immediate) {
          result = func.apply(context, args);
          context = args = null;
        }
      }
    }
    var debounced = function debounced() {
      context = this;
      args = arguments;
      timestamp = Date.now();
      var callNow = immediate && !timeout;
      if (!timeout) timeout = setTimeout(later, wait);
      if (callNow) {
        result = func.apply(context, args);
        context = args = null;
      }
      return result;
    };
    debounced.clear = function () {
      if (timeout) {
        clearTimeout(timeout);
        timeout = null;
      }
    };
    debounced.flush = function () {
      if (timeout) {
        result = func.apply(context, args);
        context = args = null;
        clearTimeout(timeout);
        timeout = null;
      }
    };
    return debounced;
  }

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  var resetFocusPathTimer;
  var prevFocusPath = [];
  var currentlySpeaking;
  var voiceOutDisabled = false;
  var fiveMinutes = 300000;
  function onFocusChangeCore() {
    var focusPath = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : [];
    if (!Announcer.enabled) {
      return;
    }
    var loaded = focusPath.every(function (elm) {
      return !elm.loading;
    });
    var focusDiff = focusPath.filter(function (elm) {
      return !prevFocusPath.includes(elm);
    });
    resetFocusPathTimer();
    if (!loaded) {
      Announcer.onFocusChange();
      return;
    }
    prevFocusPath = focusPath.slice(0);
    var toAnnounceText = [];
    var toAnnounce = focusDiff.reduce(function (acc, elm) {
      if (elm.announce) {
        acc.push([getElmName(elm), 'Announce', elm.announce]);
        toAnnounceText.push(elm.announce);
      } else if (elm.title) {
        acc.push([getElmName(elm), 'Title', elm.title]);
        toAnnounceText.push(elm.title);
      }
      return acc;
    }, []);
    focusDiff.reverse().reduce(function (acc, elm) {
      if (elm.announceContext) {
        acc.push([getElmName(elm), 'Context', elm.announceContext]);
        toAnnounceText.push(elm.announceContext);
      } else {
        acc.push([getElmName(elm), 'No Context', '']);
      }
      return acc;
    }, toAnnounce);
    if (Announcer.debug) {
      console.table(toAnnounce);
    }
    if (toAnnounceText.length) {
      return Announcer.speak(toAnnounceText.reduce(function (acc, val) {
        return acc.concat(val);
      }, []));
    }
  }
  function textToSpeech(toSpeak) {
    if (voiceOutDisabled) {
      return;
    }
    return currentlySpeaking = SpeechEngine(toSpeak);
  }
  var Announcer = {
    enabled: true,
    debug: false,
    cancel: function cancel() {
      currentlySpeaking && currentlySpeaking.cancel();
    },
    clearPrevFocus: function clearPrevFocus() {
      var depth = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
      prevFocusPath = prevFocusPath.slice(0, depth);
      resetFocusPathTimer();
    },
    speak: function speak(text) {
      var _ref = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {},
        _ref$append = _ref.append,
        append = _ref$append === void 0 ? false : _ref$append,
        _ref$notification = _ref.notification,
        notification = _ref$notification === void 0 ? false : _ref$notification;
      if (Announcer.enabled) {
        Announcer.onFocusChange.flush();
        if (append && currentlySpeaking && currentlySpeaking.active) {
          currentlySpeaking.append(text);
        } else {
          Announcer.cancel();
          textToSpeech(text);
        }
        if (notification) {
          voiceOutDisabled = true;
          currentlySpeaking.series.finally(function () {
            voiceOutDisabled = false;
            Announcer.refresh();
          });
        }
      }
      return currentlySpeaking;
    },
    setupTimers: function setupTimers() {
      var _ref2 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
        _ref2$focusDebounce = _ref2.focusDebounce,
        focusDebounce = _ref2$focusDebounce === void 0 ? 400 : _ref2$focusDebounce,
        _ref2$focusChangeTime = _ref2.focusChangeTimeout,
        focusChangeTimeout = _ref2$focusChangeTime === void 0 ? fiveMinutes : _ref2$focusChangeTime;
      Announcer.onFocusChange = debounce(onFocusChangeCore, focusDebounce);
      resetFocusPathTimer = debounce(function () {
        // Reset focus path for full announce
        prevFocusPath = [];
      }, focusChangeTimeout);
    }
  };
  Announcer.setupTimers();

  var Accessibility = {
    Announcer: Announcer,
    colorshift: function colorshift(component) {
      var type = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
      var config = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {
        brightness: 50,
        contrast: 50,
        gamma: 50
      };
      config = _objectSpread2(_objectSpread2({}, {
        brightness: 50,
        contrast: 50,
        gamma: 50
      }), config);
      var shader = type && colorshiftShader(type);
      if (shader) {
        Log$1.info('Accessibility Colorshift', type, config);
        component.rtt = true;
        component.shader = _objectSpread2({
          type: shader
        }, config);
      } else {
        Log$1.info('Accessibility Colorshift', 'Disabled');
        component.rtt = false;
        component.shader = null;
      }
    }
  };

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */

  var Log;
  var Settings;
  var ApplicationInstance$1;
  var Ads$1;
  var Lightning;
  var initLightningSdkPlugin = {
    set log(v) {
      Log = v;
    },
    set settings(v) {
      Settings = v;
    },
    set ads(v) {
      Ads$1 = v;
    },
    set lightning(v) {
      Lightning = v;
    },
    set appInstance(v) {
      ApplicationInstance$1 = v;
    }
  };

  var initMetrics = function initMetrics(config) {
    sendMetric = config.sendMetric;
  };
  var sendMetric = function sendMetric(type, event, params) {
    Log.info('Sending metric', type, event, params);
  };

  // available metric per category
  var metrics$1 = {
    app: ['launch', 'loaded', 'ready', 'close'],
    page: ['view', 'leave'],
    user: ['click', 'input'],
    media: ['abort', 'canplay', 'ended', 'pause', 'play',
    // with some videos there occur almost constant suspend events ... should investigate
    // 'suspend',
    'volumechange', 'waiting', 'seeking', 'seeked']
  };

  // error metric function (added to each category)
  var errorMetric = function errorMetric(type, message, code, visible) {
    var params = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : {};
    params = _objectSpread2({
      params: params
    }, {
      message: message,
      code: code,
      visible: visible
    });
    sendMetric(type, 'error', params);
  };
  var Metric = function Metric(type, events) {
    var options = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    return events.reduce(function (obj, event) {
      obj[event] = function (name) {
        var params = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
        params = _objectSpread2(_objectSpread2(_objectSpread2({}, options), name ? {
          name: name
        } : {}), params);
        sendMetric(type, event, params);
      };
      return obj;
    }, {
      error: function error(message, code, params) {
        errorMetric(type, message, code, params);
      },
      event: function event(name, params) {
        sendMetric(type, name, params);
      }
    });
  };
  var Metrics = function Metrics(types) {
    return Object.keys(types).reduce(function (obj, type) {
      // media metric works a bit different!
      // it's a function that accepts a url and returns an object with the available metrics
      // url is automatically passed as a param in every metric
      type === 'media' ? obj[type] = function (url) {
        return Metric(type, types[type], {
          url: url
        });
      } : obj[type] = Metric(type, types[type]);
      return obj;
    }, {
      error: errorMetric,
      event: sendMetric
    });
  };
  var Metrics$1 = Metrics(metrics$1);

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  var formatLocale = function formatLocale(locale) {
    if (locale && locale.length === 2) {
      return "".concat(locale.toLowerCase(), "-").concat(locale.toUpperCase());
    } else {
      return locale;
    }
  };
  var getLocale = function getLocale(defaultValue) {
    if ('language' in navigator) {
      var locale = formatLocale(navigator.language);
      return Promise.resolve(locale);
    } else {
      return Promise.resolve(defaultValue);
    }
  };
  var getLanguage = function getLanguage(defaultValue) {
    if ('language' in navigator) {
      var language = formatLocale(navigator.language).slice(0, 2);
      return Promise.resolve(language);
    } else {
      return Promise.resolve(defaultValue);
    }
  };
  var getCountryCode = function getCountryCode(defaultValue) {
    if ('language' in navigator) {
      var countryCode = formatLocale(navigator.language).slice(3, 5);
      return Promise.resolve(countryCode);
    } else {
      return Promise.resolve(defaultValue);
    }
  };
  var hasOrAskForGeoLocationPermission = function hasOrAskForGeoLocationPermission() {
    return new Promise(function (resolve) {
      // force to prompt for location permission
      if (Settings.get('platform', 'forceBrowserGeolocation') === true) resolve(true);
      if ('permissions' in navigator && typeof navigator.permissions.query === 'function') {
        navigator.permissions.query({
          name: 'geolocation'
        }).then(function (status) {
          resolve(status.state === 'granted' || status.status === 'granted');
        });
      } else {
        resolve(false);
      }
    });
  };
  var getLatLon = function getLatLon(defaultValue) {
    return new Promise(function (resolve) {
      hasOrAskForGeoLocationPermission().then(function (granted) {
        if (granted === true) {
          if ('geolocation' in navigator) {
            navigator.geolocation.getCurrentPosition(
            // success
            function (result) {
              return result && result.coords && resolve([result.coords.latitude, result.coords.longitude]);
            },
            // error
            function () {
              return resolve(defaultValue);
            },
            // options
            {
              enableHighAccuracy: true,
              timeout: 5000,
              maximumAge: 0
            });
          } else {
            return queryForLatLon().then(function (result) {
              return resolve(result || defaultValue);
            });
          }
        } else {
          return queryForLatLon().then(function (result) {
            return resolve(result || defaultValue);
          });
        }
      });
    });
  };
  var queryForLatLon = function queryForLatLon() {
    return new Promise(function (resolve) {
      fetch('https://geolocation-db.com/json/').then(function (response) {
        return response.json();
      }).then(function (_ref) {
        var latitude = _ref.latitude,
          longitude = _ref.longitude;
        return latitude && longitude ? resolve([latitude, longitude]) : resolve(false);
      }).catch(function () {
        return resolve(false);
      });
    });
  };

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  var defaultProfile = {
    ageRating: 'adult',
    city: 'New York',
    zipCode: '27505',
    countryCode: function countryCode() {
      return getCountryCode('US');
    },
    ip: '127.0.0.1',
    household: 'b2244e9d4c04826ccd5a7b2c2a50e7d4',
    language: function language() {
      return getLanguage('en');
    },
    latlon: function latlon() {
      return getLatLon([40.7128, 74.006]);
    },
    locale: function locale() {
      return getLocale('en-US');
    },
    mac: '00:00:00:00:00:00',
    operator: 'metrological',
    platform: 'metrological',
    packages: [],
    uid: 'ee6723b8-7ab3-462c-8d93-dbf61227998e',
    stbType: 'metrological'
  };

  var getInfo = function getInfo(key) {
    var profile = _objectSpread2(_objectSpread2({}, defaultProfile), Settings.get('platform', 'profile'));
    return Promise.resolve(typeof profile[key] === 'function' ? profile[key]() : profile[key]);
  };
  var setInfo = function setInfo(key, params) {
    if (key in defaultProfile) return defaultProfile[key] = params;
  };
  var initProfile = function initProfile(config) {
    getInfo = config.getInfo ? config.getInfo : getInfo;
    setInfo = config.setInfo ? config.setInfo : setInfo;
  };

  var initPurchase = function initPurchase(config) {
    if (config.billingUrl) config.billingUrl;
  };

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  var defaultChannels = [{
    number: 1,
    name: 'Metro News 1',
    description: 'New York Cable News Channel',
    entitled: true,
    program: {
      title: 'The Morning Show',
      description: "New York's best morning show",
      startTime: new Date(new Date() - 60 * 5 * 1000).toUTCString(),
      // started 5 minutes ago
      duration: 60 * 30,
      // 30 minutes
      ageRating: 0
    }
  }, {
    number: 2,
    name: 'MTV',
    description: 'Music Television',
    entitled: true,
    program: {
      title: 'Beavis and Butthead',
      description: 'American adult animated sitcom created by Mike Judge',
      startTime: new Date(new Date() - 60 * 20 * 1000).toUTCString(),
      // started 20 minutes ago
      duration: 60 * 45,
      // 45 minutes
      ageRating: 18
    }
  }, {
    number: 3,
    name: 'NBC',
    description: 'NBC TV Network',
    entitled: false,
    program: {
      title: 'The Tonight Show Starring Jimmy Fallon',
      description: 'Late-night talk show hosted by Jimmy Fallon on NBC',
      startTime: new Date(new Date() - 60 * 10 * 1000).toUTCString(),
      // started 10 minutes ago
      duration: 60 * 60,
      // 1 hour
      ageRating: 10
    }
  }];
  var channels = function channels() {
    return Settings.get('platform', 'tv', defaultChannels);
  };
  var randomChannel = function randomChannel() {
    return channels()[~~(channels.length * Math.random())];
  };

  var currentChannel;
  var callbacks = {};
  var emit$1 = function emit(event) {
    for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
      args[_key - 1] = arguments[_key];
    }
    callbacks[event] && callbacks[event].forEach(function (cb) {
      cb.apply(null, args);
    });
  };

  // local mock methods
  var methods = {
    getChannel: function getChannel() {
      if (!currentChannel) currentChannel = randomChannel();
      return new Promise(function (resolve, reject) {
        if (currentChannel) {
          var channel = _objectSpread2({}, currentChannel);
          delete channel.program;
          resolve(channel);
        } else {
          reject('No channel found');
        }
      });
    },
    getProgram: function getProgram() {
      if (!currentChannel) currentChannel = randomChannel();
      return new Promise(function (resolve, reject) {
        currentChannel.program ? resolve(currentChannel.program) : reject('No program found');
      });
    },
    setChannel: function setChannel(number) {
      return new Promise(function (resolve, reject) {
        if (number) {
          var newChannel = channels().find(function (c) {
            return c.number === number;
          });
          if (newChannel) {
            currentChannel = newChannel;
            var channel = _objectSpread2({}, currentChannel);
            delete channel.program;
            emit$1('channelChange', channel);
            resolve(channel);
          } else {
            reject('Channel not found');
          }
        } else {
          reject('No channel number supplied');
        }
      });
    }
  };
  var initTV = function initTV(config) {
    methods = {};
    if (config.getChannel && typeof config.getChannel === 'function') {
      methods.getChannel = config.getChannel;
    }
    if (config.getProgram && typeof config.getProgram === 'function') {
      methods.getProgram = config.getProgram;
    }
    if (config.setChannel && typeof config.setChannel === 'function') {
      methods.setChannel = config.setChannel;
    }
    if (config.emit && typeof config.emit === 'function') {
      config.emit(emit$1);
    }
  };

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  var initPin = function initPin(config) {
    if (config.submit && typeof config.submit === 'function') {
      config.submit;
    }
    if (config.check && typeof config.check === 'function') {
      config.check;
    }
  };

  var executeAsPromise = (function (method) {
    var args = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
    var context = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : null;
    var result;
    if (method && typeof method === 'function') {
      try {
        result = method.apply(context, args);
      } catch (e) {
        result = e;
      }
    } else {
      result = method;
    }

    // if it looks like a duck .. ehm ... promise and talks like a promise, let's assume it's a promise
    if (result !== null && _typeof(result) === 'object' && result.then && typeof result.then === 'function') {
      return result;
    }
    // otherwise make it into a promise
    else {
      return new Promise(function (resolve, reject) {
        if (result instanceof Error) {
          reject(result);
        } else {
          resolve(result);
        }
      });
    }
  });

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */

  var events$1 = {
    abort: 'Abort',
    canplay: 'CanPlay',
    canplaythrough: 'CanPlayThrough',
    durationchange: 'DurationChange',
    emptied: 'Emptied',
    encrypted: 'Encrypted',
    ended: 'Ended',
    error: 'Error',
    interruptbegin: 'InterruptBegin',
    interruptend: 'InterruptEnd',
    loadeddata: 'LoadedData',
    loadedmetadata: 'LoadedMetadata',
    loadstart: 'LoadStart',
    pause: 'Pause',
    play: 'Play',
    playing: 'Playing',
    progress: 'Progress',
    ratechange: 'Ratechange',
    seeked: 'Seeked',
    seeking: 'Seeking',
    stalled: 'Stalled',
    // suspend: 'Suspend', // this one is called a looooot for some videos
    timeupdate: 'TimeUpdate',
    volumechange: 'VolumeChange',
    waiting: 'Waiting'
  };

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */

  var autoSetupMixin = (function (sourceObject) {
    var setup = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : function () {};
    var ready = false;
    var doSetup = function doSetup() {
      if (ready === false) {
        setup();
        ready = true;
      }
    };
    return Object.keys(sourceObject).reduce(function (obj, key) {
      if (typeof sourceObject[key] === 'function') {
        obj[key] = function () {
          doSetup();
          return sourceObject[key].apply(sourceObject, arguments);
        };
      } else if (typeof Object.getOwnPropertyDescriptor(sourceObject, key).get === 'function') {
        obj.__defineGetter__(key, function () {
          doSetup();
          return Object.getOwnPropertyDescriptor(sourceObject, key).get.apply(sourceObject);
        });
      } else if (typeof Object.getOwnPropertyDescriptor(sourceObject, key).set === 'function') {
        obj.__defineSetter__(key, function () {
          doSetup();
          return Object.getOwnPropertyDescriptor(sourceObject, key).set.sourceObject[key].apply(sourceObject, arguments);
        });
      } else {
        obj[key] = sourceObject[key];
      }
      return obj;
    }, {});
  });

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */

  var timeout = null;
  var easeExecution = (function (cb, delay) {
    clearTimeout(timeout);
    timeout = setTimeout(function () {
      cb();
    }, delay);
  });

  var VideoTexture = (function () {
    return /*#__PURE__*/function (_Lightning$Component) {
      function VideoTexture() {
        _classCallCheck(this, VideoTexture);
        return _callSuper(this, VideoTexture, arguments);
      }
      _inherits(VideoTexture, _Lightning$Component);
      return _createClass(VideoTexture, [{
        key: "videoEl",
        get: function get() {
          return this._videoEl;
        },
        set: function set(v) {
          this._videoEl = v;
        }
      }, {
        key: "videoView",
        get: function get() {
          return this.tag('Video');
        }
      }, {
        key: "videoTexture",
        get: function get() {
          return this.videoView.texture;
        }
      }, {
        key: "isVisible",
        get: function get() {
          return this.videoView.alpha === 1 && this.videoView.visible === true;
        }
      }, {
        key: "_init",
        value: function _init() {
          this._createVideoTexture();
        }
      }, {
        key: "_createVideoTexture",
        value: function _createVideoTexture() {
          var stage = this.stage;
          var gl = stage.gl;
          var glTexture = gl.createTexture();
          gl.bindTexture(gl.TEXTURE_2D, glTexture);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          this.videoTexture.options = {
            source: glTexture,
            w: this.videoEl.width,
            h: this.videoEl.height
          };
          this.videoView.w = this.videoEl.width / this.stage.getRenderPrecision();
          this.videoView.h = this.videoEl.height / this.stage.getRenderPrecision();
        }
      }, {
        key: "start",
        value: function start() {
          var _this = this;
          var stage = this.stage;
          this._lastTime = 0;
          if (!this._updateVideoTexture) {
            this._updateVideoTexture = function () {
              if (_this.videoTexture.options.source && _this.videoEl.videoWidth && _this.active) {
                var gl = stage.gl;
                var currentTime = new Date().getTime();
                var getVideoPlaybackQuality = _this.videoEl.getVideoPlaybackQuality();

                // When BR2_PACKAGE_GST1_PLUGINS_BAD_PLUGIN_DEBUGUTILS is not set in WPE, webkitDecodedFrameCount will not be available.
                // We'll fallback to fixed 30fps in this case.
                // As 'webkitDecodedFrameCount' is about to deprecate, check for the 'totalVideoFrames'
                var frameCount = getVideoPlaybackQuality ? getVideoPlaybackQuality.totalVideoFrames : _this.videoEl.webkitDecodedFrameCount;
                var mustUpdate = frameCount ? _this._lastFrame !== frameCount : _this._lastTime < currentTime - 30;
                if (mustUpdate) {
                  _this._lastTime = currentTime;
                  _this._lastFrame = frameCount;
                  try {
                    gl.bindTexture(gl.TEXTURE_2D, _this.videoTexture.options.source);
                    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
                    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, _this.videoEl);
                    _this._lastFrame = _this.videoEl.webkitDecodedFrameCount;
                    _this.videoView.visible = true;
                    _this.videoTexture.options.w = _this.videoEl.width;
                    _this.videoTexture.options.h = _this.videoEl.height;
                    var expectedAspectRatio = _this.videoView.w / _this.videoView.h;
                    var realAspectRatio = _this.videoEl.width / _this.videoEl.height;
                    if (expectedAspectRatio > realAspectRatio) {
                      _this.videoView.scaleX = realAspectRatio / expectedAspectRatio;
                      _this.videoView.scaleY = 1;
                    } else {
                      _this.videoView.scaleY = expectedAspectRatio / realAspectRatio;
                      _this.videoView.scaleX = 1;
                    }
                  } catch (e) {
                    Log.error('texImage2d video', e);
                    _this.stop();
                  }
                  _this.videoTexture.source.forceRenderUpdate();
                }
              }
            };
          }
          if (!this._updatingVideoTexture) {
            stage.on('frameStart', this._updateVideoTexture);
            this._updatingVideoTexture = true;
          }
        }
      }, {
        key: "stop",
        value: function stop() {
          var stage = this.stage;
          stage.removeListener('frameStart', this._updateVideoTexture);
          this._updatingVideoTexture = false;
          this.videoView.visible = false;
          if (this.videoTexture.options.source) {
            var gl = stage.gl;
            gl.bindTexture(gl.TEXTURE_2D, this.videoTexture.options.source);
            gl.clearColor(0, 0, 0, 1);
            gl.clear(gl.COLOR_BUFFER_BIT);
          }
        }
      }, {
        key: "position",
        value: function position(top, left) {
          this.videoView.patch({
            x: left,
            y: top
          });
        }
      }, {
        key: "size",
        value: function size(width, height) {
          this.videoView.patch({
            w: width,
            h: height
          });
        }
      }, {
        key: "show",
        value: function show() {
          this.videoView.alpha = 1;
        }
      }, {
        key: "hide",
        value: function hide() {
          this.videoView.alpha = 0;
        }
      }], [{
        key: "_template",
        value: function _template() {
          return {
            Video: {
              alpha: 1,
              visible: false,
              pivot: 0.5,
              texture: {
                type: Lightning.textures.StaticTexture,
                options: {}
              }
            }
          };
        }
      }]);
    }(Lightning.Component);
  });

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  var mediaUrl$1 = function mediaUrl(url) {
    return url;
  };
  var videoEl;
  var videoTexture;
  var metrics;
  var _consumer;
  var precision = 1;
  var textureMode = false;
  var initVideoPlayer = function initVideoPlayer(config) {
    if (config.mediaUrl) {
      mediaUrl$1 = config.mediaUrl;
    }
  };
  // todo: add this in a 'Registry' plugin
  // to be able to always clean this up on app close
  var eventHandlers = {};
  var state$1 = {
    adsEnabled: false,
    playing: false,
    _playingAds: false,
    get playingAds() {
      return this._playingAds;
    },
    set playingAds(val) {
      if (this._playingAds !== val) {
        this._playingAds = val;
        fireOnConsumer$1(val === true ? 'AdStart' : 'AdEnd');
      }
    },
    skipTime: false,
    playAfterSeek: null
  };
  var hooks = {
    play: function play() {
      state$1.playing = true;
    },
    pause: function pause() {
      state$1.playing = false;
    },
    seeked: function seeked() {
      state$1.playAfterSeek === true && videoPlayerPlugin.play();
      state$1.playAfterSeek = null;
    },
    abort: function abort() {
      deregisterEventListeners();
    }
  };
  var withPrecision = function withPrecision(val) {
    return Math.round(precision * val) + 'px';
  };
  var fireOnConsumer$1 = function fireOnConsumer(event, args) {
    if (_consumer) {
      _consumer.fire('$videoPlayer' + event, args, videoEl.currentTime);
      _consumer.fire('$videoPlayerEvent', event, args, videoEl.currentTime);
    }
  };
  var fireHook = function fireHook(event, args) {
    hooks[event] && typeof hooks[event] === 'function' && hooks[event].call(null, event, args);
  };
  var customLoader = null;
  var customUnloader = null;
  var loader$1 = function loader(url, videoEl, config) {
    return customLoader && typeof customLoader === 'function' ? customLoader(url, videoEl, config) : new Promise(function (resolve) {
      url = mediaUrl$1(url);
      videoEl.setAttribute('src', url);
      videoEl.load();
      resolve();
    });
  };
  var unloader = function unloader(videoEl) {
    return customUnloader && typeof customUnloader === 'function' ? customUnloader(videoEl) : new Promise(function (resolve) {
      videoEl.removeAttribute('src');
      videoEl.load();
      resolve();
    });
  };
  var setupVideoTag = function setupVideoTag() {
    var videoEls = document.getElementsByTagName('video');
    if (videoEls && videoEls.length) {
      return videoEls[0];
    } else {
      var _videoEl = document.createElement('video');
      var platformSettingsWidth = Settings.get('platform', 'width') ? Settings.get('platform', 'width') : 1920;
      var platformSettingsHeight = Settings.get('platform', 'height') ? Settings.get('platform', 'height') : 1080;
      _videoEl.setAttribute('id', 'video-player');
      _videoEl.setAttribute('width', withPrecision(platformSettingsWidth));
      _videoEl.setAttribute('height', withPrecision(platformSettingsHeight));
      _videoEl.style.position = 'absolute';
      _videoEl.style.zIndex = '1';
      _videoEl.style.display = 'none';
      _videoEl.style.visibility = 'hidden';
      _videoEl.style.top = withPrecision(0);
      _videoEl.style.left = withPrecision(0);
      _videoEl.style.width = withPrecision(platformSettingsWidth);
      _videoEl.style.height = withPrecision(platformSettingsHeight);
      document.body.appendChild(_videoEl);
      return _videoEl;
    }
  };
  var setUpVideoTexture = function setUpVideoTexture() {
    if (!ApplicationInstance$1.tag('VideoTexture')) {
      var el = ApplicationInstance$1.stage.c({
        type: VideoTexture(),
        ref: 'VideoTexture',
        zIndex: 0,
        videoEl: videoEl
      });
      ApplicationInstance$1.childList.addAt(el, 0);
    }
    return ApplicationInstance$1.tag('VideoTexture');
  };
  var registerEventListeners = function registerEventListeners() {
    Log.info('VideoPlayer', 'Registering event listeners');
    Object.keys(events$1).forEach(function (event) {
      var handler = function handler(e) {
        // Fire a metric for each event (if it exists on the metrics object)
        if (metrics && metrics[event] && typeof metrics[event] === 'function') {
          metrics[event]({
            currentTime: videoEl.currentTime
          });
        }
        // fire an internal hook
        fireHook(event, {
          videoElement: videoEl,
          event: e
        });

        // fire the event (with human friendly event name) to the consumer of the VideoPlayer
        fireOnConsumer$1(events$1[event], {
          videoElement: videoEl,
          event: e
        });
      };
      eventHandlers[event] = handler;
      videoEl.addEventListener(event, handler);
    });
  };
  var deregisterEventListeners = function deregisterEventListeners() {
    Log.info('VideoPlayer', 'Deregistering event listeners');
    Object.keys(eventHandlers).forEach(function (event) {
      videoEl.removeEventListener(event, eventHandlers[event]);
    });
    eventHandlers = {};
  };
  var videoPlayerPlugin = {
    consumer: function consumer(component) {
      _consumer = component;
    },
    loader: function loader(loaderFn) {
      customLoader = loaderFn;
    },
    unloader: function unloader(unloaderFn) {
      customUnloader = unloaderFn;
    },
    position: function position() {
      var top = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
      var left = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
      videoEl.style.left = withPrecision(left);
      videoEl.style.top = withPrecision(top);
      if (textureMode === true) {
        videoTexture.position(top, left);
      }
    },
    size: function size() {
      var width = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 1920;
      var height = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1080;
      videoEl.style.width = withPrecision(width);
      videoEl.style.height = withPrecision(height);
      videoEl.width = parseFloat(videoEl.style.width);
      videoEl.height = parseFloat(videoEl.style.height);
      if (textureMode === true) {
        videoTexture.size(width, height);
      }
    },
    area: function area() {
      var top = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
      var right = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1920;
      var bottom = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 1080;
      var left = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 0;
      this.position(top, left);
      this.size(right - left, bottom - top);
    },
    open: function open(url) {
      var _this = this;
      var config = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      if (!this.canInteract) return;
      metrics = Metrics$1.media(url);
      this.hide();
      deregisterEventListeners();
      if (this.src == url) {
        this.clear().then(this.open(url, config));
      } else {
        var adConfig = {
          enabled: state$1.adsEnabled,
          duration: 300
        };
        if (config.videoId) {
          adConfig.caid = config.videoId;
        }
        Ads$1.get(adConfig, _consumer).then(function (ads) {
          state$1.playingAds = true;
          ads.prerolls().then(function () {
            state$1.playingAds = false;
            loader$1(url, videoEl, config).then(function () {
              registerEventListeners();
              _this.show();
              _this.play();
            }).catch(function (e) {
              fireOnConsumer$1('Error', {
                videoElement: videoEl,
                event: e
              });

              // This is not API-compliant, as it results in firing "$videoPlayererror" rather than "$videoPlayerError".
              // See docs here for API-compliant events -> https://github.com/Metrological/metrological-sdk/blob/master/docs/plugins/videoplayer.md#event-overview
              // It has been kept for backwards compatability for library consumers who may have already written handler functions to match it.
              fireOnConsumer$1('error', {
                videoElement: videoEl,
                event: e
              });
            });
          });
        });
      }
    },
    reload: function reload() {
      if (!this.canInteract) return;
      var url = videoEl.getAttribute('src');
      this.close();
      this.open(url);
    },
    close: function close() {
      var _this2 = this;
      Ads$1.cancel();
      if (state$1.playingAds) {
        state$1.playingAds = false;
        Ads$1.stop();
        // call self in next tick
        setTimeout(function () {
          _this2.close();
        });
      }
      if (!this.canInteract) return;
      this.clear();
      this.hide();
      deregisterEventListeners();
    },
    clear: function clear() {
      if (!this.canInteract) return;
      // pause the video first to disable sound
      this.pause();
      if (textureMode === true) videoTexture.stop();
      return unloader(videoEl).then(function () {
        fireOnConsumer$1('Clear', {
          videoElement: videoEl
        });
      });
    },
    play: function play() {
      if (!this.canInteract) return;
      if (textureMode === true) videoTexture.start();
      executeAsPromise(videoEl.play, null, videoEl).catch(function (e) {
        fireOnConsumer$1('Error', {
          videoElement: videoEl,
          event: e
        });

        // This is not API-compliant, as it results in firing "$videoPlayererror" rather than "$videoPlayerError".
        // See docs here for API-compliant events -> https://github.com/Metrological/metrological-sdk/blob/master/docs/plugins/videoplayer.md#event-overview
        // It has been kept for backwards compatability for library consumers who may have already written handler functions to match it.
        fireOnConsumer$1('error', {
          videoElement: videoEl,
          event: e
        });
      });
    },
    pause: function pause() {
      if (!this.canInteract) return;
      videoEl.pause();
    },
    playPause: function playPause() {
      if (!this.canInteract) return;
      this.playing === true ? this.pause() : this.play();
    },
    mute: function mute() {
      var muted = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : true;
      if (!this.canInteract) return;
      videoEl.muted = muted;
    },
    loop: function loop() {
      var looped = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : true;
      videoEl.loop = looped;
    },
    seek: function seek(time) {
      if (!this.canInteract) return;
      if (!this.src) return;
      // define whether should continue to play after seek is complete (in seeked hook)
      if (state$1.playAfterSeek === null) {
        state$1.playAfterSeek = !!state$1.playing;
      }
      // pause before actually seeking
      this.pause();
      // currentTime always between 0 and the duration of the video (minus 0.1s to not set to the final frame and stall the video)
      videoEl.currentTime = Math.max(0, Math.min(time, this.duration - 0.1));
    },
    skip: function skip(seconds) {
      var _this3 = this;
      if (!this.canInteract) return;
      if (!this.src) return;
      state$1.skipTime = (state$1.skipTime || videoEl.currentTime) + seconds;
      easeExecution(function () {
        _this3.seek(state$1.skipTime);
        state$1.skipTime = false;
      }, 300);
    },
    show: function show() {
      if (!this.canInteract) return;
      if (textureMode === true) {
        videoTexture.show();
      } else {
        videoEl.style.display = 'block';
        videoEl.style.visibility = 'visible';
      }
    },
    hide: function hide() {
      if (!this.canInteract) return;
      if (textureMode === true) {
        videoTexture.hide();
      } else {
        videoEl.style.display = 'none';
        videoEl.style.visibility = 'hidden';
      }
    },
    enableAds: function enableAds() {
      var enabled = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : true;
      state$1.adsEnabled = enabled;
    },
    /* Public getters */
    get duration() {
      return videoEl && (isNaN(videoEl.duration) ? Infinity : videoEl.duration);
    },
    get currentTime() {
      return videoEl && videoEl.currentTime;
    },
    get muted() {
      return videoEl && videoEl.muted;
    },
    get looped() {
      return videoEl && videoEl.loop;
    },
    get src() {
      return videoEl && videoEl.getAttribute('src');
    },
    get playing() {
      return state$1.playing;
    },
    get playingAds() {
      return state$1.playingAds;
    },
    get canInteract() {
      // todo: perhaps add an extra flag wether we allow interactions (i.e. pauze, mute, etc.) during ad playback
      return state$1.playingAds === false;
    },
    get top() {
      return videoEl && parseFloat(videoEl.style.top);
    },
    get left() {
      return videoEl && parseFloat(videoEl.style.left);
    },
    get bottom() {
      return videoEl && parseFloat(videoEl.style.top - videoEl.style.height);
    },
    get right() {
      return videoEl && parseFloat(videoEl.style.left - videoEl.style.width);
    },
    get width() {
      return videoEl && parseFloat(videoEl.style.width);
    },
    get height() {
      return videoEl && parseFloat(videoEl.style.height);
    },
    get visible() {
      if (textureMode === true) {
        return videoTexture.isVisible;
      } else {
        return videoEl && videoEl.style.display === 'block';
      }
    },
    get adsEnabled() {
      return state$1.adsEnabled;
    },
    // prefixed with underscore to indicate 'semi-private'
    // because it's not recommended to interact directly with the video element
    get _videoEl() {
      return videoEl;
    },
    get _consumer() {
      return _consumer;
    }
  };
  autoSetupMixin(videoPlayerPlugin, function () {
    precision = ApplicationInstance$1 && ApplicationInstance$1.stage && ApplicationInstance$1.stage.getRenderPrecision() || precision;
    videoEl = setupVideoTag();
    textureMode = Settings.get('platform', 'textureMode', false);
    if (textureMode === true) {
      videoEl.setAttribute('crossorigin', 'anonymous');
      videoTexture = setUpVideoTexture();
    }
  });

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  var consumer;
  var getAds = function getAds() {
    // todo: enable some default ads during development, maybe from the settings.json
    return Promise.resolve({
      prerolls: [],
      midrolls: [],
      postrolls: []
    });
  };
  var initAds = function initAds(config) {
    if (config.getAds) {
      getAds = config.getAds;
    }
  };
  var state = {
    active: false
  };
  var playSlot = function playSlot() {
    var slot = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : [];
    return slot.reduce(function (promise, ad) {
      return promise.then(function () {
        return playAd(ad);
      });
    }, Promise.resolve(null));
  };
  var playAd = function playAd(ad) {
    return new Promise(function (resolve) {
      if (state.active === false) {
        Log$1.info('Ad', 'Skipping add due to inactive state');
        return resolve();
      }
      // is it safe to rely on videoplayer plugin already created the video tag?
      var videoEl = document.getElementsByTagName('video')[0];
      videoEl.style.display = 'block';
      videoEl.style.visibility = 'visible';
      videoEl.src = mediaUrl$1(ad.url);
      videoEl.load();
      var timeEvents = null;
      var timeout;
      var cleanup = function cleanup() {
        // remove all listeners
        Object.keys(handlers).forEach(function (handler) {
          return videoEl.removeEventListener(handler, handlers[handler]);
        });
        resolve();
      };
      var handlers = {
        play: function play() {
          Log$1.info('Ad', 'Play ad', ad.url);
          fireOnConsumer('Play', ad);
          sendBeacon(ad.callbacks, 'defaultImpression');
        },
        ended: function ended() {
          fireOnConsumer('Ended', ad);
          sendBeacon(ad.callbacks, 'complete');
          cleanup();
        },
        timeupdate: function timeupdate() {
          if (!timeEvents && videoEl.duration) {
            // calculate when to fire the time based events (now that duration is known)
            timeEvents = {
              firstQuartile: videoEl.duration / 4,
              midPoint: videoEl.duration / 2,
              thirdQuartile: videoEl.duration / 4 * 3
            };
            Log$1.info('Ad', 'Calculated quartiles times', {
              timeEvents: timeEvents
            });
          }
          if (timeEvents && timeEvents.firstQuartile && videoEl.currentTime >= timeEvents.firstQuartile) {
            fireOnConsumer('FirstQuartile', ad);
            delete timeEvents.firstQuartile;
            sendBeacon(ad.callbacks, 'firstQuartile');
          }
          if (timeEvents && timeEvents.midPoint && videoEl.currentTime >= timeEvents.midPoint) {
            fireOnConsumer('MidPoint', ad);
            delete timeEvents.midPoint;
            sendBeacon(ad.callbacks, 'midPoint');
          }
          if (timeEvents && timeEvents.thirdQuartile && videoEl.currentTime >= timeEvents.thirdQuartile) {
            fireOnConsumer('ThirdQuartile', ad);
            delete timeEvents.thirdQuartile;
            sendBeacon(ad.callbacks, 'thirdQuartile');
          }
        },
        stalled: function stalled() {
          fireOnConsumer('Stalled', ad);
          timeout = setTimeout(function () {
            cleanup();
          }, 5000); // make timeout configurable
        },
        canplay: function canplay() {
          timeout && clearTimeout(timeout);
        },
        error: function error() {
          fireOnConsumer('Error', ad);
          cleanup();
        },
        // this doesn't work reliably on sky box, moved logic to timeUpdate event
        // loadedmetadata() {
        //   // calculate when to fire the time based events (now that duration is known)
        //   timeEvents = {
        //     firstQuartile: videoEl.duration / 4,
        //     midPoint: videoEl.duration / 2,
        //     thirdQuartile: (videoEl.duration / 4) * 3,
        //   }
        // },
        abort: function abort() {
          cleanup();
        } // todo: pause, resume, mute, unmute beacons
      };
      // add all listeners
      Object.keys(handlers).forEach(function (handler) {
        return videoEl.addEventListener(handler, handlers[handler]);
      });
      videoEl.play();
    });
  };
  var sendBeacon = function sendBeacon(callbacks, event) {
    if (callbacks && callbacks[event]) {
      Log$1.info('Ad', 'Sending beacon', event, callbacks[event]);
      return callbacks[event].reduce(function (promise, url) {
        return promise.then(function () {
          return fetch(url)
          // always resolve, also in case of a fetch error (so we don't block firing the rest of the beacons for this event)
          // note: for fetch failed http responses don't throw an Error :)
          .then(function (response) {
            if (response.status === 200) {
              fireOnConsumer('Beacon' + event + 'Sent');
            } else {
              fireOnConsumer('Beacon' + event + 'Failed' + response.status);
            }
            Promise.resolve(null);
          }).catch(function () {
            Promise.resolve(null);
          });
        });
      }, Promise.resolve(null));
    } else {
      Log$1.info('Ad', 'No callback found for ' + event);
    }
  };
  var fireOnConsumer = function fireOnConsumer(event, args) {
    if (consumer) {
      consumer.fire('$ad' + event, args);
      consumer.fire('$adEvent', event, args);
    }
  };
  var Ads = {
    get: function get(config, videoPlayerConsumer) {
      if (config.enabled === false) {
        return Promise.resolve({
          prerolls: function prerolls() {
            return Promise.resolve();
          }
        });
      }
      consumer = videoPlayerConsumer;
      return new Promise(function (resolve) {
        Log$1.info('Ad', 'Starting session');
        getAds(config).then(function (ads) {
          Log$1.info('Ad', 'API result', ads);
          resolve({
            prerolls: function prerolls() {
              if (ads.preroll) {
                state.active = true;
                fireOnConsumer('PrerollSlotImpression', ads);
                sendBeacon(ads.preroll.callbacks, 'slotImpression');
                return playSlot(ads.preroll.ads).then(function () {
                  fireOnConsumer('PrerollSlotEnd', ads);
                  sendBeacon(ads.preroll.callbacks, 'slotEnd');
                  state.active = false;
                });
              }
              return Promise.resolve();
            },
            midrolls: function midrolls() {
              return Promise.resolve();
            },
            postrolls: function postrolls() {
              return Promise.resolve();
            }
          });
        });
      });
    },
    cancel: function cancel() {
      Log$1.info('Ad', 'Cancel Ad');
      state.active = false;
    },
    stop: function stop() {
      Log$1.info('Ad', 'Stop Ad');
      state.active = false;
      // fixme: duplication
      var videoEl = document.getElementsByTagName('video')[0];
      videoEl.pause();
      videoEl.removeAttribute('src');
    }
  };

  var isMergeableObject = function isMergeableObject(value) {
    return isNonNullObject(value) && !isSpecial(value);
  };
  function isNonNullObject(value) {
    return !!value && _typeof(value) === 'object';
  }
  function isSpecial(value) {
    var stringValue = Object.prototype.toString.call(value);
    return stringValue === '[object RegExp]' || stringValue === '[object Date]' || isReactElement(value);
  }

  // see https://github.com/facebook/react/blob/b5ac963fb791d1298e7f396236383bc955f916c1/src/isomorphic/classic/element/ReactElement.js#L21-L25
  var canUseSymbol = typeof Symbol === 'function' && Symbol.for;
  var REACT_ELEMENT_TYPE = canUseSymbol ? Symbol.for('react.element') : 0xeac7;
  function isReactElement(value) {
    return value.$$typeof === REACT_ELEMENT_TYPE;
  }
  function emptyTarget(val) {
    return Array.isArray(val) ? [] : {};
  }
  function cloneUnlessOtherwiseSpecified(value, options) {
    return options.clone !== false && options.isMergeableObject(value) ? deepmerge(emptyTarget(value), value, options) : value;
  }
  function defaultArrayMerge(target, source, options) {
    return target.concat(source).map(function (element) {
      return cloneUnlessOtherwiseSpecified(element, options);
    });
  }
  function getMergeFunction(key, options) {
    if (!options.customMerge) {
      return deepmerge;
    }
    var customMerge = options.customMerge(key);
    return typeof customMerge === 'function' ? customMerge : deepmerge;
  }
  function getEnumerableOwnPropertySymbols(target) {
    return Object.getOwnPropertySymbols ? Object.getOwnPropertySymbols(target).filter(function (symbol) {
      return Object.propertyIsEnumerable.call(target, symbol);
    }) : [];
  }
  function getKeys(target) {
    return Object.keys(target).concat(getEnumerableOwnPropertySymbols(target));
  }
  function propertyIsOnObject(object, property) {
    try {
      return property in object;
    } catch (_) {
      return false;
    }
  }

  // Protects from prototype poisoning and unexpected merging up the prototype chain.
  function propertyIsUnsafe(target, key) {
    return propertyIsOnObject(target, key) // Properties are safe to merge if they don't exist in the target yet,
    && !(Object.hasOwnProperty.call(target, key) // unsafe if they exist up the prototype chain,
    && Object.propertyIsEnumerable.call(target, key)); // and also unsafe if they're nonenumerable.
  }
  function mergeObject(target, source, options) {
    var destination = {};
    if (options.isMergeableObject(target)) {
      getKeys(target).forEach(function (key) {
        destination[key] = cloneUnlessOtherwiseSpecified(target[key], options);
      });
    }
    getKeys(source).forEach(function (key) {
      if (propertyIsUnsafe(target, key)) {
        return;
      }
      if (propertyIsOnObject(target, key) && options.isMergeableObject(source[key])) {
        destination[key] = getMergeFunction(key, options)(target[key], source[key], options);
      } else {
        destination[key] = cloneUnlessOtherwiseSpecified(source[key], options);
      }
    });
    return destination;
  }
  function deepmerge(target, source, options) {
    options = options || {};
    options.arrayMerge = options.arrayMerge || defaultArrayMerge;
    options.isMergeableObject = options.isMergeableObject || isMergeableObject;
    // cloneUnlessOtherwiseSpecified is added to `options` so that custom arrayMerge()
    // implementations can use it. The caller may not replace it.
    options.cloneUnlessOtherwiseSpecified = cloneUnlessOtherwiseSpecified;
    var sourceIsArray = Array.isArray(source);
    var targetIsArray = Array.isArray(target);
    var sourceAndTargetTypesMatch = sourceIsArray === targetIsArray;
    if (!sourceAndTargetTypesMatch) {
      return cloneUnlessOtherwiseSpecified(source, options);
    } else if (sourceIsArray) {
      return options.arrayMerge(target, source, options);
    } else {
      return mergeObject(target, source, options);
    }
  }
  deepmerge.all = function deepmergeAll(array, options) {
    if (!Array.isArray(array)) {
      throw new Error('first argument should be an array');
    }
    return array.reduce(function (prev, next) {
      return deepmerge(prev, next, options);
    }, {});
  };
  var deepmerge_1 = deepmerge;
  var cjs = deepmerge_1;

  /*!
   * is-plain-object <https://github.com/jonschlinkert/is-plain-object>
   *
   * Copyright (c) 2014-2017, Jon Schlinkert.
   * Released under the MIT License.
   */

  function isObject$2(o) {
    return Object.prototype.toString.call(o) === '[object Object]';
  }
  function isPlainObject(o) {
    var ctor, prot;
    if (isObject$2(o) === false) return false;

    // If has modified constructor
    ctor = o.constructor;
    if (ctor === undefined) return true;

    // If has modified prototype
    prot = ctor.prototype;
    if (isObject$2(prot) === false) return false;

    // If constructor does not have an Object-specific method
    if (prot.hasOwnProperty('isPrototypeOf') === false) {
      return false;
    }

    // Most likely a plain Object
    return true;
  }

  var warned = false;
  var deprecated = function deprecated() {
    var force = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
    if (force === true || warned === false) {
      console.warn(["The 'Locale'-plugin in the Lightning-SDK is deprecated and will be removed in future releases.", "Please consider using the new 'Language'-plugin instead.", 'https://rdkcentral.github.io/Lightning-SDK/#/plugins/language'].join('\n\n'));
    }
    warned = true;
  };
  var Locale = /*#__PURE__*/function () {
    function Locale() {
      _classCallCheck(this, Locale);
      this.__enabled = false;
    }

    /**
     * Loads translation object from external json file.
     *
     * @param {String} path Path to resource.
     * @return {Promise}
     */
    return _createClass(Locale, [{
      key: "load",
      value: (function () {
        var _load = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(path) {
          var _this = this;
          return _regenerator().w(function (_context) {
            while (1) switch (_context.n) {
              case 0:
                if (this.__enabled) {
                  _context.n = 1;
                  break;
                }
                return _context.a(2);
              case 1:
                _context.n = 2;
                return fetch(path).then(function (resp) {
                  return resp.json();
                }).then(function (resp) {
                  _this.loadFromObject(resp);
                });
              case 2:
                return _context.a(2);
            }
          }, _callee, this);
        }));
        function load(_x) {
          return _load.apply(this, arguments);
        }
        return load;
      }()
      /**
       * Sets language used by module.
       *
       * @param {String} lang
       */
      )
    }, {
      key: "setLanguage",
      value: function setLanguage(lang) {
        deprecated();
        this.__enabled = true;
        this.language = lang;
      }

      /**
       * Returns reference to translation object for current language.
       *
       * @return {Object}
       */
    }, {
      key: "tr",
      get: function get() {
        deprecated(true);
        return this.__trObj[this.language];
      }

      /**
       * Loads translation object from existing object (binds existing object).
       *
       * @param {Object} trObj
       */
    }, {
      key: "loadFromObject",
      value: function loadFromObject(trObj) {
        deprecated();
        var fallbackLanguage = 'en';
        if (Object.keys(trObj).indexOf(this.language) === -1) {
          Log$1.warn('No translations found for: ' + this.language);
          if (Object.keys(trObj).indexOf(fallbackLanguage) > -1) {
            Log$1.warn('Using fallback language: ' + fallbackLanguage);
            this.language = fallbackLanguage;
          } else {
            var error = 'No translations found for fallback language: ' + fallbackLanguage;
            Log$1.error(error);
            throw Error(error);
          }
        }
        this.__trObj = trObj;
        for (var _i = 0, _Object$values = Object.values(this.__trObj); _i < _Object$values.length; _i++) {
          var lang = _Object$values[_i];
          for (var _i2 = 0, _Object$keys = Object.keys(lang); _i2 < _Object$keys.length; _i2++) {
            var str = _Object$keys[_i2];
            lang[str] = new LocalizedString(lang[str]);
          }
        }
      }
    }]);
  }();
  /**
   * Extended string class used for localization.
   */
  var LocalizedString = /*#__PURE__*/function (_String) {
    function LocalizedString() {
      _classCallCheck(this, LocalizedString);
      return _callSuper(this, LocalizedString, arguments);
    }
    _inherits(LocalizedString, _String);
    return _createClass(LocalizedString, [{
      key: "format",
      value:
      /**
       * Returns formatted LocalizedString.
       * Replaces each placeholder value (e.g. {0}, {1}) with corresponding argument.
       *
       * E.g.:
       * > new LocalizedString('{0} and {1} and {0}').format('A', 'B');
       * A and B and A
       *
       * @param  {...any} args List of arguments for placeholders.
       */
      function format() {
        for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
          args[_key] = arguments[_key];
        }
        var sub = args.reduce(function (string, arg, index) {
          return string.split("{".concat(index, "}")).join(arg);
        }, this);
        return new LocalizedString(sub);
      }
    }]);
  }(/*#__PURE__*/_wrapNativeSuper(String));
  var Locale$1 = new Locale();

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */

  var VersionLabel = /*#__PURE__*/function (_Lightning$Component) {
    function VersionLabel() {
      _classCallCheck(this, VersionLabel);
      return _callSuper(this, VersionLabel, arguments);
    }
    _inherits(VersionLabel, _Lightning$Component);
    return _createClass(VersionLabel, [{
      key: "_firstActive",
      value: function _firstActive() {
        this.tag('Text').text = "APP - v".concat(this.version, "\nSDK - v").concat(this.sdkVersion);
        this.tag('Text').loadTexture();
        this.w = this.tag('Text').renderWidth + 40;
        this.h = this.tag('Text').renderHeight + 5;
      }
    }], [{
      key: "_template",
      value: function _template() {
        return {
          rect: true,
          color: 0xbb0078ac,
          h: 40,
          w: 100,
          x: function x(w) {
            return w - 50;
          },
          y: function y(h) {
            return h - 50;
          },
          mount: 1,
          Text: {
            w: function w(_w) {
              return _w;
            },
            h: function h(_h) {
              return _h;
            },
            y: 5,
            x: 20,
            text: {
              fontSize: 22,
              lineHeight: 26
            }
          }
        };
      }
    }]);
  }(Lightning$1.Component);

  var FpsIndicator = /*#__PURE__*/function (_Lightning$Component) {
    function FpsIndicator() {
      _classCallCheck(this, FpsIndicator);
      return _callSuper(this, FpsIndicator, arguments);
    }
    _inherits(FpsIndicator, _Lightning$Component);
    return _createClass(FpsIndicator, [{
      key: "_setup",
      value: function _setup() {
        var _this = this;
        this.config = _objectSpread2(_objectSpread2({}, {
          log: false,
          interval: 500,
          threshold: 1
        }), Settings$1.get('platform', 'showFps'));
        this.fps = 0;
        this.lastFps = this.fps - this.config.threshold;
        var fpsCalculator = function fpsCalculator() {
          _this.fps = ~~(1 / _this.stage.dt);
        };
        this.stage.on('frameStart', fpsCalculator);
        this.stage.off('framestart', fpsCalculator);
        this.interval = setInterval(this.showFps.bind(this), this.config.interval);
      }
    }, {
      key: "_firstActive",
      value: function _firstActive() {
        this.showFps();
      }
    }, {
      key: "_detach",
      value: function _detach() {
        clearInterval(this.interval);
      }
    }, {
      key: "showFps",
      value: function showFps() {
        if (Math.abs(this.lastFps - this.fps) <= this.config.threshold) return;
        this.lastFps = this.fps;
        // green
        var bgColor = 0xff008000;
        // orange
        if (this.fps <= 40 && this.fps > 20) bgColor = 0xffffa500;
        // red
        else if (this.fps <= 20) bgColor = 0xffff0000;
        this.tag('Background').setSmooth('color', bgColor);
        this.tag('Counter').text = "".concat(this.fps);
        this.config.log && Log$1.info('FPS', this.fps);
      }
    }], [{
      key: "_template",
      value: function _template() {
        return {
          rect: true,
          color: 0xffffffff,
          texture: Lightning$1.Tools.getRoundRect(80, 80, 40),
          h: 80,
          w: 80,
          x: 100,
          y: 100,
          mount: 1,
          Background: {
            x: 3,
            y: 3,
            texture: Lightning$1.Tools.getRoundRect(72, 72, 36),
            color: 0xff008000
          },
          Counter: {
            w: function w(_w) {
              return _w;
            },
            h: function h(_h) {
              return _h;
            },
            y: 10,
            text: {
              fontSize: 32,
              textAlign: 'center'
            }
          },
          Text: {
            w: function w(_w2) {
              return _w2;
            },
            h: function h(_h2) {
              return _h2;
            },
            y: 48,
            text: {
              fontSize: 15,
              textAlign: 'center',
              text: 'FPS'
            }
          }
        };
      }
    }]);
  }(Lightning$1.Component);

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */

  var fetchJson = (function (file) {
    return new Promise(function (resolve, reject) {
      var xhr = new XMLHttpRequest();
      xhr.onreadystatechange = function () {
        if (xhr.readyState == XMLHttpRequest.DONE) {
          // file protocol returns 0
          // http(s) protocol returns 200
          if (xhr.status === 0 || xhr.status === 200) resolve(JSON.parse(xhr.responseText));else reject(xhr.statusText);
        }
      };
      xhr.open('GET', file);
      xhr.send(null);
    });
  });

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */

  var basePath;
  var _proxyUrl;
  var initUtils = function initUtils(config) {
    basePath = _ensureUrlWithProtocol(makeFullStaticPath(window.location.pathname, config.path || '/'));
    if (config.proxyUrl) {
      _proxyUrl = _ensureUrlWithProtocol(config.proxyUrl);
    }
  };
  var Utils = {
    asset: function asset(relPath) {
      return basePath + relPath;
    },
    proxyUrl: function proxyUrl(url) {
      var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      return _proxyUrl ? _proxyUrl + '?' + _makeQueryString(url, options) : url;
    },
    makeQueryString: function makeQueryString() {
      return _makeQueryString.apply(void 0, arguments);
    },
    // since imageworkers don't work without protocol
    ensureUrlWithProtocol: function ensureUrlWithProtocol() {
      return _ensureUrlWithProtocol.apply(void 0, arguments);
    }
  };
  var _ensureUrlWithProtocol = function _ensureUrlWithProtocol(url) {
    if (/^\/[^/]/i.test(url) && /^(?:file:)/i.test(window.location.protocol)) {
      return window.location.protocol + '//' + url;
    }
    if (/^\/\//.test(url)) {
      return window.location.protocol + url;
    }
    if (!/^(?:https?:)/i.test(url)) {
      return window.location.origin + url;
    }
    return url;
  };
  var makeFullStaticPath = function makeFullStaticPath() {
    var pathname = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '/';
    var path = arguments.length > 1 ? arguments[1] : undefined;
    // ensure path has traling slash
    path = path.charAt(path.length - 1) !== '/' ? path + '/' : path;

    // if path is URL, we assume it's already the full static path, so we just return it
    if (/^(?:https?:)?(?:\/\/)/.test(path)) {
      return path;
    }
    if (path.charAt(0) === '/') {
      return path;
    } else {
      // cleanup the pathname (i.e. remove possible index.html)
      pathname = cleanUpPathName(pathname);

      // remove possible leading dot from path
      path = path.charAt(0) === '.' ? path.substr(1) : path;
      // ensure path has leading slash
      path = path.charAt(0) !== '/' ? '/' + path : path;
      return pathname + path;
    }
  };
  var cleanUpPathName = function cleanUpPathName(pathname) {
    if (pathname.slice(-1) === '/') return pathname.slice(0, -1);
    var parts = pathname.split('/');
    if (parts[parts.length - 1].indexOf('.') > -1) parts.pop();
    return parts.join('/');
  };
  var _makeQueryString = function _makeQueryString(url) {
    var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    var type = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 'url';
    // add operator as an option
    options.operator = 'metrological'; // Todo: make this configurable (via url?)
    // add type (= url or qr) as an option, with url as the value
    options[type] = url;
    return Object.keys(options).map(function (key) {
      return encodeURIComponent(key) + '=' + encodeURIComponent('' + options[key]);
    }).join('&');
  };

  var meta = {};
  var translations = {};
  var language = null;
  var initLanguage = function initLanguage(file) {
    var language = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
    return new Promise(function (resolve, reject) {
      fetchJson(file).then(function (json) {
        setTranslations(json);
        // set language (directly or in a promise)
        _typeof(language) === 'object' && 'then' in language && typeof language.then === 'function' ? language.then(function (lang) {
          return setLanguage(lang).then(resolve).catch(reject);
        }).catch(function (e) {
          Log$1.error(e);
          reject(e);
        }) : setLanguage(language).then(resolve).catch(reject);
      }).catch(function () {
        var error = 'Language file ' + file + ' not found';
        Log$1.error(error);
        reject(error);
      });
    });
  };
  var setTranslations = function setTranslations(obj) {
    if ('meta' in obj) {
      meta = _objectSpread2({}, obj.meta);
      delete obj.meta;
    }
    translations = obj;
  };
  var setLanguage = function setLanguage(lng) {
    language = null;
    return new Promise(function (resolve, reject) {
      if (lng in translations) {
        language = lng;
      } else {
        if ('map' in meta && lng in meta.map && meta.map[lng] in translations) {
          language = meta.map[lng];
        } else if ('default' in meta && meta.default in translations) {
          var error = 'Translations for Language ' + language + ' not found. Using default language ' + meta.default;
          Log$1.warn(error);
          language = meta.default;
        } else {
          var _error = 'Translations for Language ' + language + ' not found.';
          Log$1.error(_error);
          reject(_error);
        }
      }
      if (language) {
        Log$1.info('Setting language to', language);
        var translationsObj = translations[language];
        if (_typeof(translationsObj) === 'object') {
          resolve();
        } else if (typeof translationsObj === 'string') {
          var url = Utils.asset(translationsObj);
          fetchJson(url).then(function (json) {
            // save the translations for this language (to prevent loading twice)
            translations[language] = json;
            resolve();
          }).catch(function (e) {
            var error = 'Error while fetching ' + url;
            Log$1.error(error, e);
            reject(error);
          });
        }
      }
    });
  };

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  var registry = {
    eventListeners: [],
    timeouts: [],
    intervals: [],
    targets: []
  };
  var Registry = {
    // Timeouts
    setTimeout: function (_setTimeout) {
      function setTimeout(_x, _x2) {
        return _setTimeout.apply(this, arguments);
      }
      setTimeout.toString = function () {
        return _setTimeout.toString();
      };
      return setTimeout;
    }(function (cb, timeout) {
      for (var _len = arguments.length, params = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) {
        params[_key - 2] = arguments[_key];
      }
      var timeoutId = setTimeout(function () {
        registry.timeouts = registry.timeouts.filter(function (id) {
          return id !== timeoutId;
        });
        cb.apply(null, params);
      }, timeout, params);
      Log$1.info('Set Timeout', 'ID: ' + timeoutId);
      registry.timeouts.push(timeoutId);
      return timeoutId;
    }),
    clearTimeout: function (_clearTimeout) {
      function clearTimeout(_x3) {
        return _clearTimeout.apply(this, arguments);
      }
      clearTimeout.toString = function () {
        return _clearTimeout.toString();
      };
      return clearTimeout;
    }(function (timeoutId) {
      if (registry.timeouts.indexOf(timeoutId) > -1) {
        registry.timeouts = registry.timeouts.filter(function (id) {
          return id !== timeoutId;
        });
        Log$1.info('Clear Timeout', 'ID: ' + timeoutId);
        clearTimeout(timeoutId);
      } else {
        Log$1.error('Clear Timeout', 'ID ' + timeoutId + ' not found');
      }
    }),
    clearTimeouts: function clearTimeouts() {
      var _this = this;
      registry.timeouts.forEach(function (timeoutId) {
        _this.clearTimeout(timeoutId);
      });
    },
    // Intervals
    setInterval: function (_setInterval) {
      function setInterval(_x4, _x5) {
        return _setInterval.apply(this, arguments);
      }
      setInterval.toString = function () {
        return _setInterval.toString();
      };
      return setInterval;
    }(function (cb, interval) {
      for (var _len2 = arguments.length, params = new Array(_len2 > 2 ? _len2 - 2 : 0), _key2 = 2; _key2 < _len2; _key2++) {
        params[_key2 - 2] = arguments[_key2];
      }
      var intervalId = setInterval(function () {
        registry.intervals.filter(function (id) {
          return id !== intervalId;
        });
        cb.apply(null, params);
      }, interval, params);
      Log$1.info('Set Interval', 'ID: ' + intervalId);
      registry.intervals.push(intervalId);
      return intervalId;
    }),
    clearInterval: function (_clearInterval) {
      function clearInterval(_x6) {
        return _clearInterval.apply(this, arguments);
      }
      clearInterval.toString = function () {
        return _clearInterval.toString();
      };
      return clearInterval;
    }(function (intervalId) {
      if (registry.intervals.indexOf(intervalId) > -1) {
        registry.intervals = registry.intervals.filter(function (id) {
          return id !== intervalId;
        });
        Log$1.info('Clear Interval', 'ID: ' + intervalId);
        clearInterval(intervalId);
      } else {
        Log$1.error('Clear Interval', 'ID ' + intervalId + ' not found');
      }
    }),
    clearIntervals: function clearIntervals() {
      var _this2 = this;
      registry.intervals.forEach(function (intervalId) {
        _this2.clearInterval(intervalId);
      });
    },
    // Event listeners
    addEventListener: function addEventListener(target, event, handler) {
      target.addEventListener(event, handler);
      var targetIndex = registry.targets.indexOf(target) > -1 ? registry.targets.indexOf(target) : registry.targets.push(target) - 1;
      registry.eventListeners[targetIndex] = registry.eventListeners[targetIndex] || {};
      registry.eventListeners[targetIndex][event] = registry.eventListeners[targetIndex][event] || [];
      registry.eventListeners[targetIndex][event].push(handler);
      Log$1.info('Add eventListener', 'Target:', target, 'Event: ' + event, 'Handler:', handler.toString());
    },
    removeEventListener: function removeEventListener(target, event, handler) {
      var targetIndex = registry.targets.indexOf(target);
      if (targetIndex > -1 && registry.eventListeners[targetIndex] && registry.eventListeners[targetIndex][event] && registry.eventListeners[targetIndex][event].indexOf(handler) > -1) {
        registry.eventListeners[targetIndex][event] = registry.eventListeners[targetIndex][event].filter(function (fn) {
          return fn !== handler;
        });
        Log$1.info('Remove eventListener', 'Target:', target, 'Event: ' + event, 'Handler:', handler.toString());
        target.removeEventListener(event, handler);
        // remove key from event listeners object when no events are registered for that event
        Object.keys(registry.eventListeners[targetIndex]).forEach(function (event) {
          if (registry.eventListeners[targetIndex][event].length === 0) {
            delete registry.eventListeners[targetIndex][event];
          }
        });
        // remove reference to the target when target has no event listeners registered
        if (Object.keys(registry.eventListeners[targetIndex]).length === 0) {
          registry.targets.splice(targetIndex, 1);
          registry.eventListeners.splice(targetIndex, 1);
        }
      } else {
        Log$1.error('Remove eventListener', 'Not found', 'Target', target, 'Event: ' + event, 'Handler', handler.toString());
      }
    },
    // if `event` is omitted, removes all registered event listeners for target
    // if `target` is also omitted, removes all registered event listeners
    removeEventListeners: function removeEventListeners(target, event) {
      var _this3 = this;
      if (target && event) {
        var targetIndex = registry.targets.indexOf(target);
        if (targetIndex > -1) {
          registry.eventListeners[targetIndex][event].forEach(function (handler) {
            _this3.removeEventListener(target, event, handler);
          });
        }
      } else if (target) {
        var _targetIndex = registry.targets.indexOf(target);
        if (_targetIndex > -1) {
          Object.keys(registry.eventListeners[_targetIndex]).forEach(function (_event) {
            _this3.removeEventListeners(target, _event);
          });
        }
      } else {
        Object.keys(registry.eventListeners).forEach(function (targetIndex) {
          _this3.removeEventListeners(registry.targets[targetIndex]);
        });
      }
    },
    // Clear everything (to be called upon app close for proper cleanup)
    clear: function clear() {
      this.clearTimeouts();
      this.clearIntervals();
      this.removeEventListeners();
      registry.eventListeners = [];
      registry.timeouts = [];
      registry.intervals = [];
      registry.targets = [];
    }
  };

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */

  var isObject$1 = function isObject(v) {
    return _typeof(v) === 'object' && v !== null;
  };
  var isString$1 = function isString(v) {
    return typeof v === 'string';
  };

  var colors = {
    white: '#ffffff',
    black: '#000000',
    red: '#ff0000',
    green: '#00ff00',
    blue: '#0000ff',
    yellow: '#feff00',
    cyan: '#00feff',
    magenta: '#ff00ff'
  };
  var normalizedColors = {
    //store for normalized colors
  };
  var addColors = function addColors(colorsToAdd, value) {
    if (isObject$1(colorsToAdd)) {
      // clean up normalizedColors if they exist in the to be added colors
      Object.keys(colorsToAdd).forEach(function (color) {
        return cleanUpNormalizedColors(color);
      });
      colors = Object.assign({}, colors, colorsToAdd);
    } else if (isString$1(colorsToAdd) && value) {
      cleanUpNormalizedColors(colorsToAdd);
      colors[colorsToAdd] = value;
    }
  };
  var cleanUpNormalizedColors = function cleanUpNormalizedColors(color) {
    for (var c in normalizedColors) {
      if (c.indexOf(color) > -1) {
        delete normalizedColors[c];
      }
    }
  };
  var initColors = function initColors(file) {
    return new Promise(function (resolve, reject) {
      if (_typeof(file) === 'object') {
        addColors(file);
        return resolve();
      }
      fetchJson(file).then(function (json) {
        addColors(json);
        return resolve();
      }).catch(function () {
        var error = 'Colors file ' + file + ' not found';
        Log$1.error(error);
        return reject(error);
      });
    });
  };

  var name = "@lightningjs/sdk";
  var version = "5.5.7";
  var license = "Apache-2.0";
  var types = "index.d.ts";
  var scripts = {
  	postinstall: "node ./scripts/postinstall.js",
  	lint: "eslint '**/*.js'",
  	release: "npm publish --access public",
  	typedoc: "typedoc --tsconfig tsconfig.typedoc.json",
  	tsd: "tsd"
  };
  var husky = {
  	hooks: {
  		"pre-commit": "lint-staged"
  	}
  };
  var dependencies = {
  	"@babel/polyfill": "^7.11.5",
  	"@lightningjs/core": "^2.20.1",
  	"@metrological/sdk": "^1.0.2",
  	"@michieljs/execute-as-promise": "^1.0.0",
  	deepmerge: "^4.2.2",
  	"is-plain-object": "^5.0.0",
  	localcookies: "^2.0.0",
  	shelljs: "^0.8.5",
  	"url-polyfill": "^1.1.10",
  	"whatwg-fetch": "^3.0.0"
  };
  var devDependencies = {
  	"@babel/core": "^7.11.6",
  	"@babel/plugin-transform-parameters": "^7.10.5 ",
  	"@babel/plugin-transform-spread": "^7.11.0",
  	"@babel/preset-env": "^7.11.5",
  	"babel-eslint": "^10.1.0",
  	eslint: "^7.10.0",
  	"eslint-config-prettier": "^6.12.0",
  	"eslint-plugin-prettier": "^3.1.4",
  	husky: "^4.3.0",
  	"lint-staged": "^10.4.0",
  	prettier: "^1.19.1",
  	rollup: "^1.32.1",
  	"rollup-plugin-babel": "^4.4.0",
  	tsd: "^0.22.0",
  	typedoc: "^0.23.9"
  };
  var repository = {
  	type: "git",
  	url: "git@github.com:rdkcentral/Lightning-SDK.git"
  };
  var bugs = {
  	url: "https://github.com/rdkcentral/Lightning-SDK/issues"
  };
  var packageInfo = {
  	name: name,
  	version: version,
  	license: license,
  	types: types,
  	scripts: scripts,
  	"lint-staged": {
  	"*.js": [
  		"eslint --fix"
  	],
  	"src/startApp.js": [
  		"rollup -c ./rollup.config.js"
  	]
  },
  	husky: husky,
  	dependencies: dependencies,
  	devDependencies: devDependencies,
  	repository: repository,
  	bugs: bugs
  };

  var AppInstance;
  var defaultOptions = {
    stage: {
      w: 1920,
      h: 1080,
      precision: 1,
      clearColor: 0x00000000,
      canvas2d: false
    },
    debug: false,
    defaultFontFace: 'RobotoRegular',
    keys: {
      8: 'Back',
      13: 'Enter',
      27: 'Menu',
      37: 'Left',
      38: 'Up',
      39: 'Right',
      40: 'Down',
      174: 'ChannelDown',
      175: 'ChannelUp',
      178: 'Stop',
      250: 'PlayPause',
      191: 'Search',
      // Use "/" for keyboard
      409: 'Search'
    }
  };
  var customFontFaces = [];
  var fontLoader = function fontLoader(fonts, store) {
    return new Promise(function (resolve, reject) {
      fonts.map(function (_ref) {
        var family = _ref.family,
          url = _ref.url,
          urls = _ref.urls,
          descriptors = _ref.descriptors;
        return function () {
          var src = urls ? urls.map(function (url) {
            return 'url(' + url + ')';
          }) : 'url(' + url + ')';
          var fontFace = new FontFace(family, src, descriptors || {});
          store.push(fontFace);
          Log$1.info('Loading font', family);
          document.fonts.add(fontFace);
          return fontFace.load();
        };
      }).reduce(function (promise, method) {
        return promise.then(function () {
          return method();
        });
      }, Promise.resolve(null)).then(resolve).catch(reject);
    });
  };
  function Application (App, appData, platformSettings) {
    var width = platformSettings.width,
      height = platformSettings.height;
    if (width && height) {
      defaultOptions.stage['w'] = width;
      defaultOptions.stage['h'] = height;
      defaultOptions.stage['precision'] = width / 1920;
    }

    // support for 720p browser
    if (!width && !height && window.innerHeight === 720) {
      defaultOptions.stage['w'] = 1280;
      defaultOptions.stage['h'] = 720;
      defaultOptions.stage['precision'] = 1280 / 1920;
    }
    return /*#__PURE__*/function (_Lightning$Applicatio) {
      function Application(options) {
        var _this;
        _classCallCheck(this, Application);
        var config = cjs(defaultOptions, options, {
          isMergeableObject: isPlainObject
        });
        _this = _callSuper(this, Application, [config]);
        _this.config = config;
        return _this;
      }
      _inherits(Application, _Lightning$Applicatio);
      return _createClass(Application, [{
        key: "colorshift",
        value: function colorshift() {
          var type = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
          var config = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
          Accessibility.colorshift(this, type, config);
        }
      }, {
        key: "keymapping",
        get: function get() {
          return this.stage.application.config.keys;
        }

        /**
         * This function overrides the default keymap with the latest keymap.
         * @param customKeyMap
         * @param keepDuplicates
         */
      }, {
        key: "overrideKeyMap",
        value: function overrideKeyMap(customKeyMap) {
          var keepDuplicates = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
          var baseKeyMap = this.stage.application.config.keys;
          Object.keys(customKeyMap).reduce(function (keymapping, key) {
            // prevent duplicate values to exist in final keymapping (i.e. 2 keys triggering 'Back')
            if (!keepDuplicates) {
              Object.keys(baseKeyMap).forEach(function (baseKey) {
                if (baseKey != key && baseKeyMap[baseKey] == customKeyMap[key]) {
                  delete keymapping[baseKey];
                }
              });
            }
            keymapping[key] = customKeyMap[key];
            return keymapping;
          }, baseKeyMap);
          return baseKeyMap;
        }
      }, {
        key: "_setup",
        value: function _setup() {
          var _this2 = this;
          Promise.all([this.loadFonts(App.config && App.config.fonts || App.getFonts && App.getFonts() || []),
          // to be deprecated
          Locale$1.load(App.config && App.config.locale || App.getLocale && App.getLocale()), App.language && this.loadLanguage(App.language()), App.colors && this.loadColors(App.colors())]).then(function () {
            Metrics$1.app.loaded();
            _this2.w = _this2.config.stage.w / _this2.config.stage.precision;
            _this2.h = _this2.config.stage.h / _this2.config.stage.precision;
            AppInstance = _this2.stage.c({
              ref: 'App',
              type: App,
              zIndex: 1,
              forceZIndexContext: !!platformSettings.showVersion || !!platformSettings.showFps
            });
            _this2.childList.a(AppInstance);
            _this2._refocus();
            Log$1.info('App version', _this2.config.version);
            Log$1.info('SDK version', packageInfo.version);
            if (platformSettings.showVersion) {
              _this2.childList.a({
                ref: 'VersionLabel',
                type: VersionLabel,
                version: _this2.config.version,
                sdkVersion: packageInfo.version,
                zIndex: 1
              });
            }
            if (platformSettings.showFps) {
              _this2.childList.a({
                ref: 'FpsCounter',
                type: FpsIndicator,
                zIndex: 1
              });
            }
            _superPropGet(Application, "_setup", _this2, 3)([]);
          }).catch(console.error);
        }
      }, {
        key: "_handleBack",
        value: function _handleBack() {
          this.closeApp();
        }
      }, {
        key: "_handleExit",
        value: function _handleExit() {
          this.closeApp();
        }
      }, {
        key: "closeApp",
        value: function closeApp() {
          Log$1.info('Signaling App Close');
          if (platformSettings.onClose && typeof platformSettings.onClose === 'function') {
            platformSettings.onClose.apply(platformSettings, arguments);
          } else {
            this.close();
          }
        }
      }, {
        key: "close",
        value: function close() {
          Log$1.info('Closing App');
          Settings$1.clearSubscribers();
          Registry.clear();
          this.childList.remove(this.tag('App'));
          this.cleanupFonts();
          // force texture garbage collect
          this.stage.gc();
          this.destroy();
        }
      }, {
        key: "loadFonts",
        value: function loadFonts(fonts) {
          return platformSettings.fontLoader && typeof platformSettings.fontLoader === 'function' ? platformSettings.fontLoader(fonts, customFontFaces) : fontLoader(fonts, customFontFaces);
        }
      }, {
        key: "cleanupFonts",
        value: function cleanupFonts() {
          if ('delete' in document.fonts) {
            customFontFaces.forEach(function (fontFace) {
              Log$1.info('Removing font', fontFace.family);
              document.fonts.delete(fontFace);
            });
          } else {
            Log$1.info('No support for removing manually-added fonts');
          }
        }
      }, {
        key: "loadLanguage",
        value: function loadLanguage(config) {
          var file = Utils.asset('translations.json');
          var language = config;
          if (_typeof(language) === 'object') {
            language = config.language || null;
            file = config.file || file;
          }
          return initLanguage(file, language);
        }
      }, {
        key: "loadColors",
        value: function loadColors(config) {
          var file = Utils.asset('colors.json');
          if (config && (typeof config === 'string' || _typeof(config) === 'object')) {
            file = config;
          }
          return initColors(file);
        }
      }, {
        key: "focus",
        set: function set(v) {
          this._focussed = v;
          this._refocus();
        }
      }, {
        key: "_getFocused",
        value: function _getFocused() {
          return this._focussed || this.tag('App');
        }
      }], [{
        key: "_template",
        value: function _template() {
          return {
            w: 1920,
            h: 1080
          };
        }
      }]);
    }(Lightning$1.Application);
  }

  /*#__PURE__*/(function (_Lightning$textures$I) {
    function ScaledImageTexture(stage) {
      var _this;
      _classCallCheck(this, ScaledImageTexture);
      _this = _callSuper(this, ScaledImageTexture, [stage]);
      _this._scalingOptions = undefined;
      return _this;
    }
    _inherits(ScaledImageTexture, _Lightning$textures$I);
    return _createClass(ScaledImageTexture, [{
      key: "options",
      set: function set(options) {
        this.resizeMode = this._scalingOptions = options;
      }
    }, {
      key: "_getLookupId",
      value: function _getLookupId() {
        return "".concat(this._src, "-").concat(this._scalingOptions.type, "-").concat(this._scalingOptions.w, "-").concat(this._scalingOptions.h);
      }
    }, {
      key: "getNonDefaults",
      value: function getNonDefaults() {
        var obj = _superPropGet(ScaledImageTexture, "getNonDefaults", this, 3)([]);
        if (this._src) {
          obj.src = this._src;
        }
        return obj;
      }
    }]);
  })(Lightning$1.textures.ImageTexture);

  var events = ['timeupdate', 'error', 'ended', 'loadeddata', 'canplay', 'play', 'playing', 'pause', 'loadstart', 'seeking', 'seeked', 'encrypted'];
  var mediaUrl = function mediaUrl(url) {
    return url;
  };
  var initMediaPlayer = function initMediaPlayer(config) {
    if (config.mediaUrl) {
      mediaUrl = config.mediaUrl;
    }
  };
  /*#__PURE__*/(function (_Lightning$Component) {
    function Mediaplayer() {
      _classCallCheck(this, Mediaplayer);
      return _callSuper(this, Mediaplayer, arguments);
    }
    _inherits(Mediaplayer, _Lightning$Component);
    return _createClass(Mediaplayer, [{
      key: "_construct",
      value: function _construct() {
        this._skipRenderToTexture = false;
        this._metrics = null;
        this._textureMode = Settings$1.get('platform', 'textureMode') || false;
        Log$1.info('Texture mode: ' + this._textureMode);
        console.warn(["The 'MediaPlayer'-plugin in the Lightning-SDK is deprecated and will be removed in future releases.", "Please consider using the new 'VideoPlayer'-plugin instead.", 'https://rdkcentral.github.io/Lightning-SDK/#/plugins/videoplayer'].join('\n\n'));
      }
    }, {
      key: "skipRenderToTexture",
      set: function set(v) {
        this._skipRenderToTexture = v;
      }
    }, {
      key: "textureMode",
      get: function get() {
        return this._textureMode;
      }
    }, {
      key: "videoView",
      get: function get() {
        return this.tag('Video');
      }
    }, {
      key: "_init",
      value: function _init() {
        //re-use videotag if already there
        var videoEls = document.getElementsByTagName('video');
        if (videoEls && videoEls.length > 0) this.videoEl = videoEls[0];else {
          this.videoEl = document.createElement('video');
          this.videoEl.setAttribute('id', 'video-player');
          this.videoEl.style.position = 'absolute';
          this.videoEl.style.zIndex = '1';
          this.videoEl.style.display = 'none';
          this.videoEl.setAttribute('width', '100%');
          this.videoEl.setAttribute('height', '100%');
          this.videoEl.style.visibility = this.textureMode ? 'hidden' : 'visible';
          document.body.appendChild(this.videoEl);
        }
        if (this.textureMode && !this._skipRenderToTexture) {
          this._createVideoTexture();
        }
        this.eventHandlers = [];
      }
    }, {
      key: "_registerListeners",
      value: function _registerListeners() {
        var _this = this;
        events.forEach(function (event) {
          var handler = function handler(e) {
            if (_this._metrics && _this._metrics[event] && typeof _this._metrics[event] === 'function') {
              _this._metrics[event]({
                currentTime: _this.videoEl.currentTime
              });
            }
            _this.fire(event, {
              videoElement: _this.videoEl,
              event: e
            });
          };
          _this.eventHandlers.push(handler);
          _this.videoEl.addEventListener(event, handler);
        });
      }
    }, {
      key: "_deregisterListeners",
      value: function _deregisterListeners() {
        var _this2 = this;
        Log$1.info('Deregistering event listeners MediaPlayer');
        events.forEach(function (event, index) {
          _this2.videoEl.removeEventListener(event, _this2.eventHandlers[index]);
        });
        this.eventHandlers = [];
      }
    }, {
      key: "_attach",
      value: function _attach() {
        this._registerListeners();
      }
    }, {
      key: "_detach",
      value: function _detach() {
        this._deregisterListeners();
        this.close();
      }
    }, {
      key: "_createVideoTexture",
      value: function _createVideoTexture() {
        var stage = this.stage;
        var gl = stage.gl;
        var glTexture = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, glTexture);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        this.videoTexture.options = {
          source: glTexture,
          w: this.videoEl.width,
          h: this.videoEl.height
        };
      }
    }, {
      key: "_startUpdatingVideoTexture",
      value: function _startUpdatingVideoTexture() {
        var _this3 = this;
        if (this.textureMode && !this._skipRenderToTexture) {
          var stage = this.stage;
          if (!this._updateVideoTexture) {
            this._updateVideoTexture = function () {
              if (_this3.videoTexture.options.source && _this3.videoEl.videoWidth && _this3.active) {
                var gl = stage.gl;
                var currentTime = new Date().getTime();

                // When BR2_PACKAGE_GST1_PLUGINS_BAD_PLUGIN_DEBUGUTILS is not set in WPE, webkitDecodedFrameCount will not be available.
                // We'll fallback to fixed 30fps in this case.
                var frameCount = _this3.videoEl.webkitDecodedFrameCount;
                var mustUpdate = frameCount ? _this3._lastFrame !== frameCount : _this3._lastTime < currentTime - 30;
                if (mustUpdate) {
                  _this3._lastTime = currentTime;
                  _this3._lastFrame = frameCount;
                  try {
                    gl.bindTexture(gl.TEXTURE_2D, _this3.videoTexture.options.source);
                    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
                    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, _this3.videoEl);
                    _this3._lastFrame = _this3.videoEl.webkitDecodedFrameCount;
                    _this3.videoTextureView.visible = true;
                    _this3.videoTexture.options.w = _this3.videoEl.videoWidth;
                    _this3.videoTexture.options.h = _this3.videoEl.videoHeight;
                    var expectedAspectRatio = _this3.videoTextureView.w / _this3.videoTextureView.h;
                    var realAspectRatio = _this3.videoEl.videoWidth / _this3.videoEl.videoHeight;
                    if (expectedAspectRatio > realAspectRatio) {
                      _this3.videoTextureView.scaleX = realAspectRatio / expectedAspectRatio;
                      _this3.videoTextureView.scaleY = 1;
                    } else {
                      _this3.videoTextureView.scaleY = expectedAspectRatio / realAspectRatio;
                      _this3.videoTextureView.scaleX = 1;
                    }
                  } catch (e) {
                    Log$1.error('texImage2d video', e);
                    _this3._stopUpdatingVideoTexture();
                    _this3.videoTextureView.visible = false;
                  }
                  _this3.videoTexture.source.forceRenderUpdate();
                }
              }
            };
          }
          if (!this._updatingVideoTexture) {
            stage.on('frameStart', this._updateVideoTexture);
            this._updatingVideoTexture = true;
          }
        }
      }
    }, {
      key: "_stopUpdatingVideoTexture",
      value: function _stopUpdatingVideoTexture() {
        if (this.textureMode) {
          var stage = this.stage;
          stage.removeListener('frameStart', this._updateVideoTexture);
          this._updatingVideoTexture = false;
          this.videoTextureView.visible = false;
          if (this.videoTexture.options.source) {
            var gl = stage.gl;
            gl.bindTexture(gl.TEXTURE_2D, this.videoTexture.options.source);
            gl.clearColor(0, 0, 0, 1);
            gl.clear(gl.COLOR_BUFFER_BIT);
          }
        }
      }
    }, {
      key: "updateSettings",
      value: function updateSettings() {
        var _this4 = this;
        var settings = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
        // The Component that 'consumes' the media player.
        this._consumer = settings.consumer;
        if (this._consumer && this._consumer.getMediaplayerSettings) {
          // Allow consumer to add settings.
          settings = Object.assign(settings, this._consumer.getMediaplayerSettings());
        }
        if (!Lightning$1.Utils.equalValues(this._stream, settings.stream)) {
          if (settings.stream && settings.stream.keySystem) {
            navigator.requestMediaKeySystemAccess(settings.stream.keySystem.id, settings.stream.keySystem.config).then(function (keySystemAccess) {
              return keySystemAccess.createMediaKeys();
            }).then(function (createdMediaKeys) {
              return _this4.videoEl.setMediaKeys(createdMediaKeys);
            }).then(function () {
              if (settings.stream && settings.stream.src) _this4.open(settings.stream.src);
            }).catch(function () {
              console.error('Failed to set up MediaKeys');
            });
          } else if (settings.stream && settings.stream.src) {
            // This is here to be backwards compatible, will be removed
            // in future sdk release
            if (Settings$1.get('app', 'hls')) {
              if (!window.Hls) {
                window.Hls = /*#__PURE__*/function () {
                  function Hls() {
                    _classCallCheck(this, Hls);
                  }
                  return _createClass(Hls, null, [{
                    key: "isSupported",
                    value: function isSupported() {
                      console.warn('hls-light not included');
                      return false;
                    }
                  }]);
                }();
              }
              if (window.Hls.isSupported()) {
                if (!this._hls) this._hls = new window.Hls({
                  liveDurationInfinity: true
                });
                this._hls.loadSource(settings.stream.src);
                this._hls.attachMedia(this.videoEl);
                this.videoEl.style.display = 'block';
              }
            } else {
              this.open(settings.stream.src);
            }
          } else {
            this.close();
          }
          this._stream = settings.stream;
        }
        this._setHide(settings.hide);
        this._setVideoArea(settings.videoPos);
      }
    }, {
      key: "_setHide",
      value: function _setHide(hide) {
        if (this.textureMode) {
          this.tag('Video').setSmooth('alpha', hide ? 0 : 1);
        } else {
          this.videoEl.style.visibility = hide ? 'hidden' : 'visible';
        }
      }
    }, {
      key: "open",
      value: function open(url) {
        var _this5 = this;
        var settings = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {
          hide: false,
          videoPosition: null
        };
        // prep the media url to play depending on platform (mediaPlayerplugin)
        url = mediaUrl(url);
        this._metrics = Metrics$1.media(url);
        Log$1.info('Playing stream', url);
        if (this.application.noVideo) {
          Log$1.info('noVideo option set, so ignoring: ' + url);
          return;
        }
        // close the video when opening same url as current (effectively reloading)
        if (this.videoEl.getAttribute('src') === url) {
          this.close();
        }
        this.videoEl.setAttribute('src', url);

        // force hide, then force show (in next tick!)
        // (fixes comcast playback rollover issue)
        this.videoEl.style.visibility = 'hidden';
        this.videoEl.style.display = 'none';
        setTimeout(function () {
          _this5.videoEl.style.display = 'block';
          _this5.videoEl.style.visibility = 'visible';
        });
        this._setHide(settings.hide);
        this._setVideoArea(settings.videoPosition || [0, 0, 1920, 1080]);
      }
    }, {
      key: "close",
      value: function close() {
        // We need to pause first in order to stop sound.
        this.videoEl.pause();
        this.videoEl.removeAttribute('src');

        // force load to reset everything without errors
        this.videoEl.load();
        this._clearSrc();
        this.videoEl.style.display = 'none';
      }
    }, {
      key: "playPause",
      value: function playPause() {
        if (this.isPlaying()) {
          this.doPause();
        } else {
          this.doPlay();
        }
      }
    }, {
      key: "muted",
      get: function get() {
        return this.videoEl.muted;
      },
      set: function set(v) {
        this.videoEl.muted = v;
      }
    }, {
      key: "loop",
      get: function get() {
        return this.videoEl.loop;
      },
      set: function set(v) {
        this.videoEl.loop = v;
      }
    }, {
      key: "isPlaying",
      value: function isPlaying() {
        return this._getState() === 'Playing';
      }
    }, {
      key: "doPlay",
      value: function doPlay() {
        this.videoEl.play();
      }
    }, {
      key: "doPause",
      value: function doPause() {
        this.videoEl.pause();
      }
    }, {
      key: "reload",
      value: function reload() {
        var url = this.videoEl.getAttribute('src');
        this.close();
        this.videoEl.src = url;
      }
    }, {
      key: "getPosition",
      value: function getPosition() {
        return Promise.resolve(this.videoEl.currentTime);
      }
    }, {
      key: "setPosition",
      value: function setPosition(pos) {
        this.videoEl.currentTime = pos;
      }
    }, {
      key: "getDuration",
      value: function getDuration() {
        return Promise.resolve(this.videoEl.duration);
      }
    }, {
      key: "seek",
      value: function seek(time) {
        var absolute = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
        if (absolute) {
          this.videoEl.currentTime = time;
        } else {
          this.videoEl.currentTime += time;
        }
      }
    }, {
      key: "videoTextureView",
      get: function get() {
        return this.tag('Video').tag('VideoTexture');
      }
    }, {
      key: "videoTexture",
      get: function get() {
        return this.videoTextureView.texture;
      }
    }, {
      key: "_setVideoArea",
      value: function _setVideoArea(videoPos) {
        if (Lightning$1.Utils.equalValues(this._videoPos, videoPos)) {
          return;
        }
        this._videoPos = videoPos;
        if (this.textureMode) {
          this.videoTextureView.patch({
            smooth: {
              x: videoPos[0],
              y: videoPos[1],
              w: videoPos[2] - videoPos[0],
              h: videoPos[3] - videoPos[1]
            }
          });
        } else {
          var precision = this.stage.getRenderPrecision();
          this.videoEl.style.left = Math.round(videoPos[0] * precision) + 'px';
          this.videoEl.style.top = Math.round(videoPos[1] * precision) + 'px';
          this.videoEl.style.width = Math.round((videoPos[2] - videoPos[0]) * precision) + 'px';
          this.videoEl.style.height = Math.round((videoPos[3] - videoPos[1]) * precision) + 'px';
        }
      }
    }, {
      key: "_fireConsumer",
      value: function _fireConsumer(event, args) {
        if (this._consumer) {
          this._consumer.fire(event, args);
        }
      }
    }, {
      key: "_equalInitData",
      value: function _equalInitData(buf1, buf2) {
        if (!buf1 || !buf2) return false;
        if (buf1.byteLength != buf2.byteLength) return false;
        var dv1 = new Int8Array(buf1);
        var dv2 = new Int8Array(buf2);
        for (var i = 0; i != buf1.byteLength; i++) if (dv1[i] != dv2[i]) return false;
        return true;
      }
    }, {
      key: "error",
      value: function error(args) {
        this._fireConsumer('$mediaplayerError', args);
        this._setState('');
        return '';
      }
    }, {
      key: "loadeddata",
      value: function loadeddata(args) {
        this._fireConsumer('$mediaplayerLoadedData', args);
      }
    }, {
      key: "play",
      value: function play(args) {
        this._fireConsumer('$mediaplayerPlay', args);
      }
    }, {
      key: "playing",
      value: function playing(args) {
        this._fireConsumer('$mediaplayerPlaying', args);
        this._setState('Playing');
      }
    }, {
      key: "canplay",
      value: function canplay(args) {
        this.videoEl.play();
        this._fireConsumer('$mediaplayerStart', args);
      }
    }, {
      key: "loadstart",
      value: function loadstart(args) {
        this._fireConsumer('$mediaplayerLoad', args);
      }
    }, {
      key: "seeked",
      value: function seeked() {
        this._fireConsumer('$mediaplayerSeeked', {
          currentTime: this.videoEl.currentTime,
          duration: this.videoEl.duration || 1
        });
      }
    }, {
      key: "seeking",
      value: function seeking() {
        this._fireConsumer('$mediaplayerSeeking', {
          currentTime: this.videoEl.currentTime,
          duration: this.videoEl.duration || 1
        });
      }
    }, {
      key: "durationchange",
      value: function durationchange(args) {
        this._fireConsumer('$mediaplayerDurationChange', args);
      }
    }, {
      key: "encrypted",
      value: function encrypted(args) {
        var video = args.videoElement;
        var event = args.event;
        // FIXME: Double encrypted events need to be properly filtered by Gstreamer
        if (video.mediaKeys && !this._equalInitData(this._previousInitData, event.initData)) {
          this._previousInitData = event.initData;
          this._fireConsumer('$mediaplayerEncrypted', args);
        }
      }
    }], [{
      key: "_template",
      value: function _template() {
        return {
          Video: {
            VideoWrap: {
              VideoTexture: {
                visible: false,
                pivot: 0.5,
                texture: {
                  type: Lightning$1.textures.StaticTexture,
                  options: {}
                }
              }
            }
          }
        };
      }
    }, {
      key: "_states",
      value: function _states() {
        return [/*#__PURE__*/function (_this6) {
          function Playing() {
            _classCallCheck(this, Playing);
            return _callSuper(this, Playing, arguments);
          }
          _inherits(Playing, _this6);
          return _createClass(Playing, [{
            key: "$enter",
            value: function $enter() {
              this._startUpdatingVideoTexture();
            }
          }, {
            key: "$exit",
            value: function $exit() {
              this._stopUpdatingVideoTexture();
            }
          }, {
            key: "timeupdate",
            value: function timeupdate() {
              this._fireConsumer('$mediaplayerProgress', {
                currentTime: this.videoEl.currentTime,
                duration: this.videoEl.duration || 1
              });
            }
          }, {
            key: "ended",
            value: function ended(args) {
              this._fireConsumer('$mediaplayerEnded', args);
              this._setState('');
            }
          }, {
            key: "pause",
            value: function pause(args) {
              this._fireConsumer('$mediaplayerPause', args);
              this._setState('Playing.Paused');
            }
          }, {
            key: "_clearSrc",
            value: function _clearSrc() {
              this._fireConsumer('$mediaplayerStop', {});
              this._setState('');
            }
          }], [{
            key: "_states",
            value: function _states() {
              return [/*#__PURE__*/function (_this7) {
                function Paused() {
                  _classCallCheck(this, Paused);
                  return _callSuper(this, Paused, arguments);
                }
                _inherits(Paused, _this7);
                return _createClass(Paused);
              }(this)];
            }
          }]);
        }(this)];
      }
    }]);
  })(Lightning$1.Component);

  var localCookie = /*#__PURE__*/function () {
    function localCookie(e) {
      _classCallCheck(this, localCookie);
      return e = e || {}, this.forceCookies = e.forceCookies || !1, !0 === this._checkIfLocalStorageWorks() && !0 !== e.forceCookies ? {
        getItem: this._getItemLocalStorage,
        setItem: this._setItemLocalStorage,
        removeItem: this._removeItemLocalStorage,
        clear: this._clearLocalStorage,
        keys: this._getLocalStorageKeys
      } : {
        getItem: this._getItemCookie,
        setItem: this._setItemCookie,
        removeItem: this._removeItemCookie,
        clear: this._clearCookies,
        keys: this._getCookieKeys
      };
    }
    return _createClass(localCookie, [{
      key: "_checkIfLocalStorageWorks",
      value: function _checkIfLocalStorageWorks() {
        if ("undefined" == typeof localStorage) return !1;
        try {
          return localStorage.setItem("feature_test", "yes"), "yes" === localStorage.getItem("feature_test") && (localStorage.removeItem("feature_test"), !0);
        } catch (e) {
          return !1;
        }
      }
    }, {
      key: "_getItemLocalStorage",
      value: function _getItemLocalStorage(e) {
        return window.localStorage.getItem(e);
      }
    }, {
      key: "_setItemLocalStorage",
      value: function _setItemLocalStorage(e, t) {
        return window.localStorage.setItem(e, t);
      }
    }, {
      key: "_removeItemLocalStorage",
      value: function _removeItemLocalStorage(e) {
        return window.localStorage.removeItem(e);
      }
    }, {
      key: "_clearLocalStorage",
      value: function _clearLocalStorage() {
        return window.localStorage.clear();
      }
    }, {
      key: "_getLocalStorageKeys",
      value: function _getLocalStorageKeys() {
        return Object.keys(window.localStorage);
      }
    }, {
      key: "_getItemCookie",
      value: function _getItemCookie(e) {
        var t = document.cookie.match(RegExp("(?:^|;\\s*)" + function (e) {
          return e.replace(/([.*+?\^${}()|\[\]\/\\])/g, "\\$1");
        }(e) + "=([^;]*)"));
        return t && "" === t[1] && (t[1] = null), t ? t[1] : null;
      }
    }, {
      key: "_setItemCookie",
      value: function _setItemCookie(e, t) {
        var o = new Date(),
          r = new Date(o.getTime() + 15768e7);
        document.cookie = "".concat(e, "=").concat(t, "; expires=").concat(r.toUTCString(), ";");
      }
    }, {
      key: "_removeItemCookie",
      value: function _removeItemCookie(e) {
        document.cookie = "".concat(e, "=;Max-Age=-99999999;");
      }
    }, {
      key: "_clearCookies",
      value: function _clearCookies() {
        document.cookie.split(";").forEach(function (e) {
          document.cookie = e.replace(/^ +/, "").replace(/=.*/, "=;expires=Max-Age=-99999999");
        });
      }
    }, {
      key: "_getCookieKeys",
      value: function _getCookieKeys() {
        return document.cookie.split(";").map(function (e) {
          return e.split("=")[0];
        });
      }
    }]);
  }();

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  var initStorage = function initStorage() {
    Settings$1.get('platform', 'id');
    // todo: pass options (for example to force the use of cookies)
    new localCookie();
  };

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */

  var hasRegex = /\{\/(.*?)\/([igm]{0,3})\}/g;
  var isWildcard = /^[!*$]$/;
  var hasLookupId = /\/:\w+?@@([0-9]+?)@@/;
  var isNamedGroup = /^\/:/;

  /**
   * Test if a route is part regular expressed
   * and replace it for a simple character
   * @param route
   * @returns {*}
   */
  var stripRegex = function stripRegex(route) {
    var char = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'R';
    // if route is part regular expressed we replace
    // the regular expression for a character to
    // simplify floor calculation and backtracking
    if (hasRegex.test(route)) {
      route = route.replace(hasRegex, char);
    }
    return route;
  };

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */

  /**
   * Create a local request register
   * @param flags
   * @returns {Map<any, any>}
   */
  var createRegister = function createRegister(flags) {
    var reg = new Map()
    // store user defined and router
    // defined flags in register
  ;
    [].concat(_toConsumableArray(Object.keys(flags)), _toConsumableArray(Object.getOwnPropertySymbols(flags))).forEach(function (key) {
      reg.set(key, flags[key]);
    });
    return reg;
  };

  var Request = /*#__PURE__*/function () {
    function Request() {
      var hash = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
      var navArgs = arguments.length > 1 ? arguments[1] : undefined;
      var storeCaller = arguments.length > 2 ? arguments[2] : undefined;
      _classCallCheck(this, Request);
      /**
       * Hash we navigate to
       * @type {string}
       * @private
       */
      this._hash = hash;

      /**
       * Do we store previous hash in history
       * @type {boolean}
       * @private
       */
      this._storeCaller = storeCaller;

      /**
       * Request and navigate data
       * @type {Map}
       * @private
       */
      this._register = new Map();

      /**
       * Flag if the instance is created due to
       * this request
       * @type {boolean}
       * @private
       */
      this._isCreated = false;

      /**
       * Flag if the instance is shared between
       * previous and current request
       * @type {boolean}
       * @private
       */
      this._isSharedInstance = false;

      /**
       * Flag if the request has been cancelled
       * @type {boolean}
       * @private
       */
      this._cancelled = false;

      /**
       * if instance is shared between requests we copy state object
       * from instance before the new request overrides state
       * @type {null}
       * @private
       */
      this._copiedHistoryState = null;

      // if there are arguments attached to navigate()
      // we store them in new request
      if (isObject(navArgs)) {
        this._register = createRegister(navArgs);
      } else if (isBoolean(navArgs)) {
        // if second navigate() argument is explicitly
        // set to false we prevent the calling page
        // from ending up in history
        this._storeCaller = navArgs;
      }
      // @todo: remove because we can simply check
      // ._storeCaller property
      this._register.set(symbols.store, this._storeCaller);
    }
    return _createClass(Request, [{
      key: "cancel",
      value: function cancel() {
        Log$1.debug('[router]:', "cancelled ".concat(this._hash));
        this._cancelled = true;
      }
    }, {
      key: "url",
      get: function get() {
        return this._hash;
      }
    }, {
      key: "register",
      get: function get() {
        return this._register;
      }
    }, {
      key: "hash",
      get: function get() {
        return this._hash;
      },
      set: function set(args) {
        this._hash = args;
      }
    }, {
      key: "route",
      get: function get() {
        return this._route;
      },
      set: function set(args) {
        this._route = args;
      }
    }, {
      key: "provider",
      get: function get() {
        return this._provider;
      },
      set: function set(args) {
        this._provider = args;
      }
    }, {
      key: "providerType",
      get: function get() {
        return this._providerType;
      },
      set: function set(args) {
        this._providerType = args;
      }
    }, {
      key: "page",
      get: function get() {
        return this._page;
      },
      set: function set(args) {
        this._page = args;
      }
    }, {
      key: "isCreated",
      get: function get() {
        return this._isCreated;
      },
      set: function set(args) {
        this._isCreated = args;
      }
    }, {
      key: "isSharedInstance",
      get: function get() {
        return this._isSharedInstance;
      },
      set: function set(args) {
        this._isSharedInstance = args;
      }
    }, {
      key: "isCancelled",
      get: function get() {
        return this._cancelled;
      }
    }, {
      key: "copiedHistoryState",
      get: function get() {
        return this._copiedHistoryState;
      },
      set: function set(v) {
        this._copiedHistoryState = v;
      }
    }]);
  }();

  var Route = /*#__PURE__*/function () {
    function Route() {
      var config = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      _classCallCheck(this, Route);
      // keep backwards compatible
      var type = ['on', 'before', 'after'].reduce(function (acc, type) {
        return isFunction(config[type]) ? type : acc;
      }, undefined);
      this._cfg = config;
      if (type) {
        this._provider = {
          type: type,
          request: config[type]
        };
      }
    }
    return _createClass(Route, [{
      key: "path",
      get: function get() {
        return this._cfg.path;
      }
    }, {
      key: "name",
      get: function get() {
        return this._cfg.name;
      }
    }, {
      key: "component",
      get: function get() {
        return this._cfg.component;
      }
    }, {
      key: "options",
      get: function get() {
        return this._cfg.options;
      }
    }, {
      key: "widgets",
      get: function get() {
        return this._cfg.widgets;
      }
    }, {
      key: "cache",
      get: function get() {
        return this._cfg.cache;
      }
    }, {
      key: "hook",
      get: function get() {
        return this._cfg.hook;
      }
    }, {
      key: "beforeNavigate",
      get: function get() {
        return this._cfg.beforeNavigate;
      }
    }, {
      key: "provider",
      get: function get() {
        return this._provider;
      }
    }]);
  }();

  /**
   * Simple route length calculation
   * @param route {string}
   * @returns {number} - floor
   */
  var getFloor = function getFloor(route) {
    return stripRegex(route).split('/').length;
  };

  /**
   * return all stored routes that live on the same floor
   * @param floor
   * @returns {Array}
   */
  var getRoutesByFloor = function getRoutesByFloor(floor) {
    var matches = [];
    // simple filter of level candidates
    var _iterator = _createForOfIteratorHelper(routes.entries()),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var _step$value = _slicedToArray(_step.value, 1),
          route = _step$value[0];
        if (getFloor(route) === floor) {
          matches.push(route);
        }
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    return matches;
  };

  /**
   * return a matching route by provided hash
   * hash: home/browse/12 will match:
   * route: home/browse/:categoryId
   * @param hash {string}
   * @returns {boolean|{}} - route
   */
  var getRouteByHash = function getRouteByHash(hash) {
    // @todo: clean up on handleHash
    hash = hash.replace(/^#/, '');
    var getUrlParts = /(\/?:?[^/]+)/g;
    // grab possible candidates from stored routes
    var candidates = getRoutesByFloor(getFloor(hash));
    // break hash down in chunks
    var hashParts = hash.match(getUrlParts) || [];

    // to simplify the route matching and prevent look around
    // in our getUrlParts regex we get the regex part from
    // route candidate and store them so that we can reference
    // them when we perform the actual regex against hash
    var regexStore = [];
    var matches = candidates.filter(function (route) {
      var isMatching = true;
      // replace regex in route with lookup id => @@{storeId}@@
      if (hasRegex.test(route)) {
        var regMatches = route.match(hasRegex);
        if (regMatches && regMatches.length) {
          route = regMatches.reduce(function (fullRoute, regex) {
            var lookupId = regexStore.length;
            fullRoute = fullRoute.replace(regex, "@@".concat(lookupId, "@@"));
            regexStore.push(regex.substring(1, regex.length - 1));
            return fullRoute;
          }, route);
        }
      }
      var routeParts = route.match(getUrlParts) || [];
      for (var i = 0, j = routeParts.length; i < j; i++) {
        var routePart = routeParts[i];
        var hashPart = hashParts[i];

        // Since we support catch-all and regex driven name groups
        // we first test for regex lookup id and see if the regex
        // matches the value from the hash
        if (hasLookupId.test(routePart)) {
          var routeMatches = hasLookupId.exec(routePart);
          var storeId = routeMatches[1];
          var routeRegex = regexStore[storeId];

          // split regex and modifiers so we can use both
          // to create a new RegExp
          // eslint-disable-next-line
          var _regMatches = /\/([^\/]+)\/([igm]{0,3})/.exec(routeRegex);
          if (_regMatches && _regMatches.length) {
            var expression = _regMatches[1];
            var modifiers = _regMatches[2];
            var regex = new RegExp("^/".concat(expression, "$"), modifiers);
            if (!regex.test(hashPart)) {
              isMatching = false;
            }
          }
        } else if (isNamedGroup.test(routePart)) {
          // we kindly skip namedGroups because this is dynamic
          // we only need to the static and regex drive parts
          continue;
        } else if (hashPart && routePart.toLowerCase() !== hashPart.toLowerCase()) {
          isMatching = false;
        }
      }
      return isMatching;
    });
    if (matches.length) {
      if (matches.indexOf(hash) !== -1) {
        var match = matches[matches.indexOf(hash)];
        return routes.get(match);
      } else {
        // we give prio to static routes over dynamic
        matches = matches.sort(function (a) {
          return isNamedGroup.test(a) ? -1 : 1;
        });
        // would be strange if this fails
        // but still we test
        if (routeExists(matches[0])) {
          return routes.get(matches[0]);
        }
      }
    }
    return false;
  };
  var getValuesFromHash = function getValuesFromHash() {
    var hash = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
    var path = arguments.length > 1 ? arguments[1] : undefined;
    // replace the regex definition from the route because
    // we already did the matching part
    path = stripRegex(path, '');
    var getUrlParts = /(\/?:?[\w%\s:.-]+)/g;
    var hashParts = hash.match(getUrlParts) || [];
    var routeParts = path.match(getUrlParts) || [];
    var getNamedGroup = /^\/:([\w-]+)\/?/;
    return routeParts.reduce(function (storage, value, index) {
      var match = getNamedGroup.exec(value);
      if (match && match.length) {
        storage.set(match[1], decodeURIComponent(hashParts[index].replace(/^\//, '')));
      }
      return storage;
    }, new Map());
  };
  var getOption = function getOption(stack, prop) {
    // eslint-disable-next-line
    if (stack && stack.hasOwnProperty(prop)) {
      return stack[prop];
    }
    // we explicitly return undefined since we're testing
    // for explicit test values
  };

  /**
   * create and return new Route instance
   * @param config
   */
  var createRoute = function createRoute(config) {
    // we need to provide a bit of additional logic
    // for the bootComponent
    if (config.path === '$') {
      var options = {
        preventStorage: true
      };
      if (isObject(config.options)) {
        options = _objectSpread2(_objectSpread2({}, config.options), options);
      }
      config.options = options;
      // if configured add reference to bootRequest
      // as router after provider
      if (bootRequest) {
        config.after = bootRequest;
      }
    }
    return new Route(config);
  };

  /**
   * Create a new Router request object
   * @param url
   * @param args
   * @param store
   * @returns {*}
   */
  var createRequest = function createRequest(url, args, store) {
    return new Request(url, args, store);
  };
  var getHashByName = function getHashByName(obj) {
    if (!obj.to && !obj.name) {
      return false;
    }
    var route = getRouteByName(obj.to || obj.name);
    var hasDynamicGroup = /\/:([\w-]+)\/?/;
    var hash = route;

    // if route contains dynamic group
    // we replace them with the provided params
    if (hasDynamicGroup.test(route)) {
      if (obj.params) {
        var keys = Object.keys(obj.params);
        hash = keys.reduce(function (acc, key) {
          return acc.replace(":".concat(key), obj.params[key]);
        }, route);
      }
      if (obj.query) {
        return "".concat(hash).concat(objectToQueryString(obj.query));
      }
    }
    return hash;
  };
  var getRouteByName = function getRouteByName(name) {
    var _iterator2 = _createForOfIteratorHelper(routes.entries()),
      _step2;
    try {
      for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
        var _step2$value = _slicedToArray(_step2.value, 2),
          path = _step2$value[0],
          route = _step2$value[1];
        if (route.name === name) {
          return path;
        }
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
    return false;
  };
  var keepActivePageAlive = function keepActivePageAlive(route, request) {
    if (isString(route)) {
      var _routes = getRoutes();
      if (_routes.has(route)) {
        route = _routes.get(route);
      } else {
        return false;
      }
    }
    var register = request.register;
    var routeOptions = route.options;
    if (register.has('keepAlive')) {
      return register.get('keepAlive');
    } else if (routeOptions && routeOptions.keepAlive) {
      return routeOptions.keepAlive;
    }
    return false;
  };

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  var emit = (function (page) {
    var events = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : [];
    var params = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    if (!isArray(events)) {
      events = [events];
    }
    events.forEach(function (e) {
      var event = "_on".concat(ucfirst(e));
      if (isFunction(page[event])) {
        page[event](params);
      }
    });
  });

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  var activeWidget = null;
  var getReferences = function getReferences() {
    if (!widgetsHost) {
      return;
    }
    return widgetsHost.get().reduce(function (storage, widget) {
      var key = widget.ref.toLowerCase();
      storage[key] = widget;
      return storage;
    }, {});
  };

  /**
   * update the visibility of the available widgets
   * for the current page / route
   * @param page
   */
  var updateWidgets = function updateWidgets(widgets, page) {
    // force lowercase lookup
    var configured = (widgets || []).map(function (ref) {
      return ref.toLowerCase();
    });
    widgetsHost.forEach(function (widget) {
      widget.visible = configured.indexOf(widget.ref.toLowerCase()) !== -1;
      if (widget.visible) {
        emit(widget, ['activated'], page);
      }
    });
    if (app.state === 'Widgets' && activeWidget && !activeWidget.visible) {
      app._setState('');
    }
  };
  var getWidgetByName = function getWidgetByName(name) {
    name = ucfirst(name);
    return widgetsHost.getByRef(name) || false;
  };

  /**
   * delegate app focus to a on-screen widget
   * @param name - {string}
   */
  var focusWidget = function focusWidget(name) {
    var widget = getWidgetByName(name);
    if (widget) {
      setActiveWidget(widget);

      // if app is already in 'Widgets' state we can assume that
      // focus has been delegated from one widget to another so
      // we need to set the new widget reference and trigger a
      // new focus calculation of Lightning's focuspath
      if (app.state === 'Widgets') {
        app.reload(activeWidget);
      } else {
        app._setState('Widgets', [activeWidget]);
      }
    }
  };
  var restoreFocus = function restoreFocus() {
    activeWidget = null;
    app._setState('');
  };
  var getActiveWidget = function getActiveWidget() {
    return activeWidget;
  };
  var setActiveWidget = function setActiveWidget(instance) {
    activeWidget = instance;
  };

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  var createComponent = function createComponent(stage, type) {
    return stage.c({
      type: type,
      visible: false,
      widgets: getReferences()
    });
  };

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */

  /**
   * Simple flat array that holds the visited hashes + state Object
   * so the router can navigate back to them
   * @type {Array}
   */
  var history = [];
  var updateHistory = function updateHistory(request) {
    var hash = getActiveHash();
    if (!hash) {
      return;
    }

    // navigate storage flag
    var register = request.register;
    var forceNavigateStore = register.get(symbols.store);

    // test preventStorage on route configuration
    var activeRoute = getRouteByHash(hash);
    var preventStorage = getOption(activeRoute.options, 'preventStorage');

    // we give prio to navigate storage flag
    var store = isBoolean(forceNavigateStore) ? forceNavigateStore : !preventStorage;
    if (store) {
      var toStore = hash.replace(/^\//, '');
      var location = locationInHistory(toStore);
      var stateObject = getStateObject(getActivePage(), request);
      var routerConfig = getRouterConfig();

      // store hash if it's not a part of history or flag for
      // storage of same hash is true
      if (location === -1 || routerConfig.get('storeSameHash')) {
        history.push({
          hash: toStore,
          state: stateObject
        });
      } else {
        // if we visit the same route we want to sync history
        var prev = history.splice(location, 1)[0];
        history.push({
          hash: prev.hash,
          state: stateObject
        });
      }
    }
  };
  var locationInHistory = function locationInHistory(hash) {
    for (var i = 0; i < history.length; i++) {
      if (history[i].hash === hash) {
        return i;
      }
    }
    return -1;
  };
  var getHistoryState = function getHistoryState(hash) {
    var state = null;
    if (history.length) {
      // if no hash is provided we get the last
      // pushed history record
      if (!hash) {
        var record = history[history.length - 1];
        // could be null
        state = record.state;
      } else {
        if (locationInHistory(hash) !== -1) {
          var _record = history[locationInHistory(hash)];
          state = _record.state;
        }
      }
    }
    return state;
  };
  var replaceHistoryState = function replaceHistoryState() {
    var state = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
    var hash = arguments.length > 1 ? arguments[1] : undefined;
    if (!history.length) {
      return;
    }
    var location = hash ? locationInHistory(hash) : history.length - 1;
    if (location !== -1 && isObject(state)) {
      history[location].state = state;
    }
  };
  var getStateObject = function getStateObject(page, request) {
    // if the new request shared instance with the
    // previous request we used the copied state object
    if (request.isSharedInstance) {
      if (request.copiedHistoryState) {
        return request.copiedHistoryState;
      }
    } else if (page && isFunction(page.historyState)) {
      return page.historyState();
    }
    return null;
  };
  var getHistory = function getHistory() {
    return history.slice(0);
  };
  var setHistory = function setHistory() {
    var arr = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : [];
    if (isArray(arr)) {
      history = arr;
    }
  };

  /**
   * @type {Lightning.Application}
   */
  var application;

  /**
   * Actual instance of the app
   * @type {Lightning.Component}
   */
  var app;

  /**
   * Component that hosts all routed pages
   * @type {Lightning.Component}
   */
  var pagesHost;

  /**
   * @type {Lightning.Stage}
   */
  var stage;

  /**
   * Platform driven Router configuration
   * @type {Map<string>}
   */
  var routerConfig;

  /**
   * Component that hosts all attached widgets
   * @type {Lightning.Component}
   */
  var widgetsHost;

  /**
   * Hash we point the browser to when we boot the app
   * and there is no deep-link provided
   * @type {string|Function}
   */
  var rootHash;

  /**
   * Boot request will fire before app start
   * can be used to execute some global logic
   * and can be configured
   */
  var bootRequest;

  /**
   * Flag if we need to update the browser location hash.
   * Router can work without.
   * @type {boolean}
   */
  var updateHash = true;

  /**
   * Will be called before a route starts, can be overridden
   * via routes config
   * @param from - route we came from
   * @param to - route we navigate to
   * @returns {Promise<*>}
   */
  // eslint-disable-next-line
  var beforeEachRoute = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(from, to) {
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            return _context.a(2, true);
        }
      }, _callee);
    }));
    return function beforeEachRoute(_x, _x2) {
      return _ref.apply(this, arguments);
    };
  }();

  /**
   *  * Will be called after a navigate successfully resolved,
   * can be overridden via routes config
   */
  var afterEachRoute = function afterEachRoute() {};

  /**
   * All configured routes
   * @type {Map<string, object>}
   */
  var routes = new Map();

  /**
   * Store all page components per route
   * @type {Map<string, object>}
   */
  var components = new Map();

  /**
   * Flag if router has been initialised
   * @type {boolean}
   */
  var initialised = false;

  /**
   * Current page being rendered on screen
   * @type {null}
   */
  var activePage = null;
  var activeHash;
  var activeRoute;

  /**
   *  During the process of a navigation request a new
   *  request can start, to prevent unwanted behaviour
   *  the navigate()-method stores the last accepted hash
   *  so we can invalidate any prior requests
   */
  var lastAcceptedHash;

  /**
   * With on()-data providing behaviour the Router forced the App
   * in a Loading state. When the data-provider resolves we want to
   * change the state back to where we came from
   */
  var previousState;
  var mixin = function mixin(app) {
    // by default the Router Baseclass provides the component
    // reference in which we store our pages
    if (app.pages) {
      pagesHost = app.pages.childList;
    }
    // if the app is using widgets we grab refs
    // and hide all the widgets
    if (app.widgets && app.widgets.children) {
      widgetsHost = app.widgets.childList;
      // hide all widgets on boot
      widgetsHost.forEach(function (w) {
        return w.visible = false;
      });
    }
    app._handleBack = function (e) {
      step(-1);
      e.preventDefault();
    };
  };
  var bootRouter = function bootRouter(config, instance) {
    var appInstance = config.appInstance,
      routes = config.routes;

    // if instance is provided and it's and Lightning Component instance
    if (instance && isPage(instance)) {
      app = instance;
    }
    if (!app) {
      app = appInstance || AppInstance;
    }
    application = app.application;
    pagesHost = application.childList;
    stage = app.stage;
    routerConfig = getConfigMap();
    mixin(app);
    if (isArray(routes)) {
      setup(config);
    } else if (isFunction(routes)) {
      console.warn('[Router]: Calling Router.route() directly is deprecated.');
      console.warn('Use object config: https://rdkcentral.github.io/Lightning-SDK/#/plugins/router/configuration');
    }
  };
  var setup = function setup(config) {
    if (!initialised) {
      init(config);
    }
    config.routes.forEach(function (r) {
      var path = cleanHash(r.path);
      if (!routeExists(path)) {
        var route = createRoute(r);
        routes.set(path, route);
        // if route has a configured component property
        // we store it in a different map to simplify
        // the creating and destroying per route
        if (route.component) {
          var type = route.component;
          if (isComponentConstructor(type)) {
            if (!routerConfig.get('lazyCreate')) {
              type = createComponent(stage, type);
              pagesHost.a(type);
            }
          }
          components.set(path, type);
        }
      } else {
        console.error("".concat(path, " already exists in routes configuration"));
      }
    });
  };
  var init = function init(config) {
    rootHash = config.root;
    if (isFunction(config.boot)) {
      bootRequest = config.boot;
    }
    if (isBoolean(config.updateHash)) {
      updateHash = config.updateHash;
    }
    if (isFunction(config.beforeEachRoute)) {
      beforeEachRoute = config.beforeEachRoute;
    }
    if (isFunction(config.afterEachRoute)) {
      afterEachRoute = config.afterEachRoute;
    }
    if (config.bootComponent) {
      console.warn('[Router]: Boot Component is now available as a special router: https://rdkcentral.github.io/Lightning-SDK/#/plugins/router/configuration?id=special-routes');
      console.warn('[Router]: setting { bootComponent } property will be deprecated in a future release');
      if (isPage(config.bootComponent)) {
        config.routes.push({
          path: '$',
          component: config.bootComponent,
          // we try to assign the bootRequest as after data-provider
          // so it will behave as any other component
          after: bootRequest || null,
          options: {
            preventStorage: true
          }
        });
      } else {
        console.error("[Router]: ".concat(config.bootComponent, " is not a valid boot component"));
      }
    }
    config.routes.forEach(function (item) {
      // replacing regexes with 'R' to avoid issues with pattern matching below
      var strippedPath = stripRegex(item.path);

      // Pattern to identify the last path of the route
      // It should start with "/:" + any word  and ends with "?"
      // It should be the last path of the route
      // valid => /player/:asset/:assetId? (:assetId is optional)
      // invalid => /player/:asset/:assetId?/test (:assetId? is not an optional path)
      // invalid => /player/:asset?/:assetId? (second path is not considered as an optional path)
      var pattern = /(?:[\0-\t\x0B\f\x0E-\u2027\u202A-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])*\/:(?:[\0-\t\x0B\f\x0E-\u2027\u202A-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])*?\?$/;
      if (pattern.test(strippedPath)) {
        var optionalPath = item.path.substring(0, item.path.lastIndexOf('/'));
        var originalPath = item.path.substring(0, item.path.lastIndexOf('?'));
        item.path = originalPath;
        //Create another entry with the optional path
        var optionalItem = _objectSpread2({}, item);
        optionalItem.path = optionalPath;
        config.routes.push(optionalItem);
      }
    });
    initialised = true;
  };
  var storeComponent = function storeComponent(route, type) {
    if (components.has(route)) {
      components.set(route, type);
    }
  };
  var getComponent = function getComponent(route) {
    if (components.has(route)) {
      return components.get(route);
    }
    return null;
  };

  // delete existing route instance from memory
  var deleteCurrentInstance = function deleteCurrentInstance(route) {
    if (components.has(route) && pagesHost.getIndex(components.get(route)) !== -1) {
      pagesHost.remove(components.get(route));
      storeComponent(route, components.get(route)._routedType || components.get(route).constructor);
    }
  };

  /**
   * Test if router needs to update browser location hash
   * @returns {boolean}
   */
  var mustUpdateLocationHash = function mustUpdateLocationHash() {
    if (!routerConfig || !routerConfig.size) {
      return false;
    }
    // we need support to either turn change hash off
    // per platform or per app
    var updateConfig = routerConfig.get('updateHash');
    return !(isBoolean(updateConfig) && !updateConfig || isBoolean(updateHash) && !updateHash);
  };

  /**
   * Will be called when a new navigate() request has completed
   * and has not been expired due to it's async nature
   * @param request
   */
  var onRequestResolved = function onRequestResolved(request) {
    var hash = request.hash;
    var route = request.route;
    var register = request.register;
    var page = request.page;

    // clean up history if modifier is set
    if (getOption(route.options, 'clearHistory')) {
      setHistory([]);
    } else if (hash && !isWildcard.test(route.path)) {
      updateHistory(request);
    }

    // we only update the stackLocation if a route
    // is not expired before it resolves
    storeComponent(route.path, page);
    if (request.isSharedInstance || !request.isCreated) {
      emit(page, 'changed');
    } else if (request.isCreated) {
      emit(page, 'mounted');
    }

    // only update widgets if we have a host
    if (widgetsHost) {
      updateWidgets(route.widgets, page);
    }

    // we want to clean up if there is an
    // active page that is not being shared
    // between current and previous route
    if (getActivePage() && !request.isSharedInstance) {
      cleanUp(activePage, request);
    }

    // provide history object to active page
    if (register.get(symbols.historyState) && isFunction(page.historyState)) {
      page.historyState(register.get(symbols.historyState));
    }
    setActivePage(page);
    activeHash = request.hash;
    activeRoute = route.path;

    // cleanup all cancelled requests
    var _iterator = _createForOfIteratorHelper(navigateQueue.values()),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var _request = _step.value;
        if (_request.isCancelled && _request.hash) {
          navigateQueue.delete(_request.hash);
        }
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    afterEachRoute(request);
    Log$1.info('[route]:', route.path);
    Log$1.info('[hash]:', hash);
  };
  var cleanUp = function cleanUp(page, request) {
    var route = activeRoute;
    var register = request.register;
    var lazyDestroy = routerConfig.get('lazyDestroy');
    var destroyOnBack = routerConfig.get('destroyOnHistoryBack');
    var keepAlive = register.get('keepAlive');
    var isFromHistory = register.get(symbols.backtrack);
    var doCleanup = false;

    // if this request is executed due to a step back in history
    // and we have configured to destroy active page when we go back
    // in history or lazyDestory is enabled
    if (isFromHistory && (destroyOnBack || lazyDestroy)) {
      doCleanup = true;
    }

    // clean up if lazyDestroy is enabled and the keepAlive flag
    // in navigation register is false
    if (lazyDestroy && !keepAlive) {
      doCleanup = true;
    }

    // if the current and new request share the same route blueprint
    if (activeRoute === request.route.path) {
      doCleanup = true;
    }
    if (doCleanup) {
      // grab original class constructor if
      // statemachine routed else store constructor
      storeComponent(route, page._routedType || page.constructor);

      // actual remove of page from memory
      pagesHost.remove(page);

      // force texture gc() if configured
      // so we can cleanup textures in the same tick
      if (routerConfig.get('gcOnUnload')) {
        stage.gc();
      }
    } else {
      // If we're not removing the page we need to
      // reset it's properties
      page.patch({
        x: 0,
        y: 0,
        scale: 1,
        visible: false,
        alpha: 1
      });
    }
  };
  var getActiveHash = function getActiveHash() {
    return activeHash;
  };
  var setActivePage = function setActivePage(page) {
    activePage = page;
  };
  var getActivePage = function getActivePage() {
    return activePage;
  };
  var getActiveRoute = function getActiveRoute() {
    return activeRoute;
  };
  var getLastHash = function getLastHash() {
    return lastAcceptedHash;
  };
  var setLastHash = function setLastHash(hash) {
    lastAcceptedHash = hash;
  };
  var setPreviousState = function setPreviousState(state) {
    previousState = state;
  };
  var getPreviousState = function getPreviousState() {
    return previousState;
  };
  var routeExists = function routeExists(key) {
    return routes.has(key);
  };
  var getRootHash = function getRootHash() {
    return rootHash;
  };
  var getBootRequest = function getBootRequest() {
    return bootRequest;
  };
  var getRouterConfig = function getRouterConfig() {
    return routerConfig;
  };
  var getRoutes = function getRoutes() {
    return routes;
  };

  var isFunction = function isFunction(v) {
    return typeof v === 'function';
  };
  var isObject = function isObject(v) {
    return _typeof(v) === 'object' && v !== null;
  };
  var isBoolean = function isBoolean(v) {
    return typeof v === 'boolean';
  };
  var isPage = function isPage(v) {
    if (v instanceof Lightning$1.Element || isComponentConstructor(v)) {
      return true;
    }
    return false;
  };
  var isComponentConstructor = function isComponentConstructor(type) {
    return type.prototype && 'isComponent' in type.prototype;
  };
  var isArray = function isArray(v) {
    return Array.isArray(v);
  };
  var ucfirst = function ucfirst(v) {
    return "".concat(v.charAt(0).toUpperCase()).concat(v.slice(1));
  };
  var isString = function isString(v) {
    return typeof v === 'string';
  };
  var isPromise = function isPromise(method) {
    var result;
    if (isFunction(method)) {
      try {
        result = method.apply(null);
      } catch (e) {
        result = e;
      }
    } else {
      result = method;
    }
    return isObject(result) && isFunction(result.then);
  };
  var cleanHash = function cleanHash() {
    var hash = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
    return hash.replace(/^#/, '').replace(/\/+$/, '');
  };
  var getConfigMap = function getConfigMap() {
    var routerSettings = Settings$1.get('platform', 'router');
    var isObj = isObject(routerSettings);
    return ['backtrack', 'gcOnUnload', 'destroyOnHistoryBack', 'lazyCreate', 'lazyDestroy', 'reuseInstance', 'autoRestoreRemote', 'numberNavigation', 'updateHash', 'storeSameHash'].reduce(function (config, key) {
      config.set(key, isObj ? routerSettings[key] : Settings$1.get('platform', key));
      return config;
    }, new Map());
  };
  var getQueryStringParams = function getQueryStringParams() {
    var hash = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : getActiveHash();
    var resumeHash = getResumeHash();
    if ((hash === '$' || !hash) && resumeHash) {
      if (isString(resumeHash)) {
        hash = resumeHash;
      }
    }
    var parse = '';
    var getQuery = /([?&].*)/;
    var matches = getQuery.exec(hash);
    var params = {};
    if (document.location && document.location.search) {
      parse = document.location.search;
    }
    if (matches && matches.length) {
      var hashParams = matches[1];
      if (parse) {
        // if location.search is not empty we
        // remove the leading ? to create a
        // valid string
        hashParams = hashParams.replace(/^\?/, '');
        // we parse hash params last so they we can always
        // override search params with hash params
        parse = "".concat(parse, "&").concat(hashParams);
      } else {
        parse = hashParams;
      }
    }
    if (parse) {
      var urlParams = new URLSearchParams(parse);
      var _iterator = _createForOfIteratorHelper(urlParams.entries()),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var _step$value = _slicedToArray(_step.value, 2),
            key = _step$value[0],
            value = _step$value[1];
          params[key] = value;
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      return params;
    } else {
      return false;
    }
  };
  var objectToQueryString = function objectToQueryString(obj) {
    if (!isObject(obj)) {
      return '';
    }
    return '?' + Object.keys(obj).map(function (key) {
      return "".concat(key, "=").concat(obj[key]);
    }).join('&');
  };
  var symbols = {
    route: Symbol('route'),
    hash: Symbol('hash'),
    store: Symbol('store'),
    fromHistory: Symbol('fromHistory'),
    expires: Symbol('expires'),
    resume: Symbol('resume'),
    backtrack: Symbol('backtrack'),
    historyState: Symbol('historyState'),
    queryParams: Symbol('queryParams')
  };

  var dataHooks = {
    on: function on(request) {
      setPreviousState(app.state || '');
      app._setState('Loading');
      return execProvider(request);
    },
    before: function before(request) {
      return execProvider(request);
    },
    after: function after(request) {
      try {
        execProvider(request, true);
      } catch (e) {
        // for now we fail silently
      }
      return Promise.resolve();
    }
  };
  var execProvider = function execProvider(request, emitProvided) {
    var route = request.route;
    var provider = route.provider;
    var expires = route.cache ? route.cache * 1000 : 0;
    var params = addPersistData(request);
    return provider.request(request.page, _objectSpread2({}, params)).then(function () {
      request.page[symbols.expires] = Date.now() + expires;
      if (emitProvided) {
        emit(request.page, 'dataProvided');
      }
    }).catch(function (e) {
      request.page[symbols.expires] = Date.now();
      throw e;
    });
  };
  var addPersistData = function addPersistData(_ref) {
    var page = _ref.page,
      route = _ref.route,
      hash = _ref.hash,
      _ref$register = _ref.register,
      register = _ref$register === void 0 ? new Map() : _ref$register;
    var urlValues = getValuesFromHash(hash, route.path);
    var queryParams = getQueryStringParams(hash);
    var pageData = new Map([].concat(_toConsumableArray(urlValues), _toConsumableArray(register)));
    var params = {};

    // make dynamic url data available to the page
    // as instance properties
    var _iterator = _createForOfIteratorHelper(pageData),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var _step$value = _slicedToArray(_step.value, 2),
          name = _step$value[0],
          value = _step$value[1];
        params[name] = value;
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
    }
    if (queryParams) {
      params[symbols.queryParams] = queryParams;
    }

    // check navigation register for persistent data
    if (register.size) {
      var obj = {};
      var _iterator2 = _createForOfIteratorHelper(register),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var _step2$value = _slicedToArray(_step2.value, 2),
            k = _step2$value[0],
            v = _step2$value[1];
          obj[k] = v;
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      page.persist = obj;
    }

    // make url data and persist data available
    // via params property
    page.params = params;
    emit(page, ['urlParams'], params);
    return params;
  };

  /**
   * Test if page passed cache-time
   * @param page
   * @returns {boolean}
   */
  var isPageExpired = function isPageExpired(page) {
    if (!page[symbols.expires]) {
      return false;
    }
    var expires = page[symbols.expires];
    var now = Date.now();
    return now >= expires;
  };
  var hasProvider = function hasProvider(path) {
    if (routeExists(path)) {
      var record = routes.get(path);
      return !!record.provider;
    }
    return false;
  };
  var getProvider = function getProvider(route) {
    // @todo: fix, route already is passed in
    if (routeExists(route.path)) {
      var _routes$get = routes.get(route.path),
        provider = _routes$get.provider;
      return {
        type: provider.type,
        provider: provider.request
      };
    }
  };

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */

  var fade = function fade(i, o) {
    return new Promise(function (resolve) {
      i.patch({
        alpha: 0,
        visible: true,
        smooth: {
          alpha: [1, {
            duration: 0.5,
            delay: 0.1
          }]
        }
      });
      // resolve on y finish
      i.transition('alpha').on('finish', function () {
        if (o) {
          o.visible = false;
        }
        resolve();
      });
    });
  };
  var crossFade = function crossFade(i, o) {
    return new Promise(function (resolve) {
      i.patch({
        alpha: 0,
        visible: true,
        smooth: {
          alpha: [1, {
            duration: 0.5,
            delay: 0.1
          }]
        }
      });
      if (o) {
        o.patch({
          smooth: {
            alpha: [0, {
              duration: 0.5,
              delay: 0.3
            }]
          }
        });
      }
      // resolve on y finish
      i.transition('alpha').on('finish', function () {
        resolve();
      });
    });
  };
  var moveOnAxes = function moveOnAxes(axis, direction, i, o) {
    var bounds = axis === 'x' ? 1920 : 1080;
    return new Promise(function (resolve) {
      i.patch(_defineProperty(_defineProperty(_defineProperty({}, "".concat(axis), direction ? bounds * -1 : bounds), "visible", true), "smooth", _defineProperty({}, "".concat(axis), [0, {
        duration: 0.4,
        delay: 0.2
      }])));
      // out is optional
      if (o) {
        o.patch(_defineProperty(_defineProperty({}, "".concat(axis), 0), "smooth", _defineProperty({}, "".concat(axis), [direction ? bounds : bounds * -1, {
          duration: 0.4,
          delay: 0.2
        }])));
      }
      // resolve on y finish
      i.transition(axis).on('finish', function () {
        resolve();
      });
    });
  };
  var up = function up(i, o) {
    return moveOnAxes('y', 0, i, o);
  };
  var down = function down(i, o) {
    return moveOnAxes('y', 1, i, o);
  };
  var left = function left(i, o) {
    return moveOnAxes('x', 0, i, o);
  };
  var right = function right(i, o) {
    return moveOnAxes('x', 1, i, o);
  };
  var Transitions = {
    fade: fade,
    crossFade: crossFade,
    up: up,
    down: down,
    left: left,
    right: right
  };

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */

  /**
   * execute transition between new / old page and
   * toggle the defined widgets
   * @todo: platform override default transition
   * @param pageIn
   * @param pageOut
   */
  var executeTransition = function executeTransition(pageIn) {
    var pageOut = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
    var transition = pageIn.pageTransition || pageIn.easing;
    var hasCustomTransitions = !!(pageIn.smoothIn || pageIn.smoothInOut || transition);
    var transitionsDisabled = getRouterConfig().get('disableTransitions');
    if (pageIn.easing) {
      console.warn('easing() method is deprecated and will be removed. Use pageTransition()');
    }

    // default behaviour is a visibility toggle
    if (!hasCustomTransitions || transitionsDisabled) {
      pageIn.visible = true;
      if (pageOut) {
        pageOut.visible = false;
      }
      return Promise.resolve();
    }
    if (transition) {
      var type;
      try {
        type = transition.call(pageIn, pageIn, pageOut);
      } catch (e) {
        type = 'crossFade';
      }
      if (isPromise(type)) {
        return type;
      }
      if (isString(type)) {
        var fn = Transitions[type];
        if (fn) {
          return fn(pageIn, pageOut);
        }
      }

      // keep backwards compatible for now
      if (pageIn.smoothIn) {
        // provide a smooth function that resolves itself
        // on transition finish
        var smooth = function smooth(p, v) {
          var args = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
          return new Promise(function (resolve) {
            pageIn.visible = true;
            pageIn.setSmooth(p, v, args);
            pageIn.transition(p).on('finish', function () {
              resolve();
            });
          });
        };
        return pageIn.smoothIn({
          pageIn: pageIn,
          smooth: smooth
        });
      }
    }
    return Transitions.crossFade(pageIn, pageOut);
  };

  /**
   * The actual loading of the component
   * */
  var load = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(request) {
      var expired, route, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            expired = false;
            _context.p = 1;
            _context.n = 2;
            return loader(request);
          case 2:
            request = _context.v;
            if (!(request && !request.isCancelled)) {
              _context.n = 4;
              break;
            }
            // in case of on() providing we need to reset
            // app state;
            if (app.state === 'Loading') {
              if (getPreviousState() === 'Widgets') {
                app._setState('Widgets', [getActiveWidget()]);
              } else {
                app._setState('');
              }
            }
            // Do page transition if instance
            // is not shared between the routes
            if (!(!request.isSharedInstance && !request.isCancelled)) {
              _context.n = 3;
              break;
            }
            _context.n = 3;
            return executeTransition(request.page, getActivePage());
          case 3:
            _context.n = 5;
            break;
          case 4:
            expired = true;
          case 5:
            if (!(expired || request.isCancelled)) {
              _context.n = 6;
              break;
            }
            Log$1.debug('[router]:', "Rejected ".concat(request.hash, " because route to ").concat(getLastHash(), " started"));
            if (request.isCreated && !request.isSharedInstance) {
              // remove from render-tree
              pagesHost.remove(request.page);
            }
            _context.n = 7;
            break;
          case 6:
            onRequestResolved(request);
            // resolve promise
            return _context.a(2, request.page);
          case 7:
            _context.n = 9;
            break;
          case 8:
            _context.p = 8;
            _t = _context.v;
            if (!_t.route) {
              console.error(_t);
            } else if (!expired) {
              // @todo: revisit
              route = _t.route; // clean up history if modifier is set
              if (getOption(route.options, 'clearHistory')) {
                setHistory([]);
              } else if (!isWildcard.test(route.path)) {
                updateHistory(_t);
              }
              if (_t.isCreated && !_t.isSharedInstance) {
                // remove from render-tree
                pagesHost.remove(_t.page);
              }
              handleError(_t);
            }
          case 9:
            return _context.a(2);
        }
      }, _callee, null, [[1, 8]]);
    }));
    return function load(_x) {
      return _ref.apply(this, arguments);
    };
  }();
  var loader = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(request) {
      var route, hash, register, type, isConstruct, provide, currentRoute, _getProvider, loadType, provider, _t2;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.p = _context2.n) {
          case 0:
            route = request.route;
            hash = request.hash;
            register = request.register; // todo: grab from Route instance
            type = getComponent(route.path);
            isConstruct = isComponentConstructor(type);
            provide = false; // if it's an instance bt we're not coming back from
            // history we test if we can re-use this instance
            if (!isConstruct && !register.get(symbols.backtrack)) {
              if (!mustReuse(route)) {
                type = type.constructor;
                isConstruct = true;
              }
            }

            // If page is Lightning Component instance
            if (!isConstruct) {
              request.page = type;
              // if we have have a data route for current page
              if (hasProvider(route.path)) {
                if (isPageExpired(type) || type[symbols.hash] !== hash) {
                  provide = true;
                }
              }
              currentRoute = getActivePage() && getActivePage()[symbols.route]; // if the new route is equal to the current route it means that both
              // route share the Component instance and stack location / since this case
              // is conflicting with the way before() and after() loading works we flag it,
              // and check platform settings in we want to re-use instance
              if (route.path === currentRoute) {
                request.isSharedInstance = true;
                // since we're re-using the instance we must attach
                // historyState to the request to prevent it from
                // being overridden.
                if (isFunction(request.page.historyState)) {
                  request.copiedHistoryState = request.page.historyState();
                }
              }
            } else {
              request.page = createComponent(stage, type);
              pagesHost.a(request.page);
              // test if need to request data provider
              if (hasProvider(route.path)) {
                provide = true;
              }
              request.isCreated = true;
            }

            // we store hash and route as properties on the page instance
            // that way we can easily calculate new behaviour on page reload
            request.page[symbols.hash] = hash;
            request.page[symbols.route] = route.path;
            _context2.p = 1;
            if (!provide) {
              _context2.n = 5;
              break;
            }
            // extract attached data-provider for route
            // we're processing
            _getProvider = getProvider(route), loadType = _getProvider.type, provider = _getProvider.provider; // update running request
            request.provider = provider;
            request.providerType = loadType;
            _context2.n = 2;
            return dataHooks[loadType](request);
          case 2:
            if (!(hash !== getLastHash())) {
              _context2.n = 3;
              break;
            }
            return _context2.a(2, false);
          case 3:
            if (request.providerType !== 'after') {
              emit(request.page, 'dataProvided');
            }
            // resolve promise
            return _context2.a(2, request);
          case 4:
            _context2.n = 6;
            break;
          case 5:
            addPersistData(request);
            return _context2.a(2, request);
          case 6:
            _context2.n = 8;
            break;
          case 7:
            _context2.p = 7;
            _t2 = _context2.v;
            request.error = _t2;
            return _context2.a(2, Promise.reject(request));
          case 8:
            return _context2.a(2);
        }
      }, _callee2, null, [[1, 7]]);
    }));
    return function loader(_x2) {
      return _ref2.apply(this, arguments);
    };
  }();
  var handleError = function handleError(request) {
    if (request && request.error) {
      console.error(request.error);
    } else if (request) {
      Log$1.error(request);
    }
    if (request.page && routeExists('!')) {
      navigate('!', {
        request: request
      }, false);
    }
  };
  var mustReuse = function mustReuse(route) {
    var opt = getOption(route.options, 'reuseInstance');
    var config = routerConfig.get('reuseInstance');

    // route always has final decision
    if (isBoolean(opt)) {
      return opt;
    }
    return !(isBoolean(config) && config === false);
  };

  var RoutedApp = /*#__PURE__*/function (_Lightning$Component) {
    function RoutedApp() {
      _classCallCheck(this, RoutedApp);
      return _callSuper(this, RoutedApp, arguments);
    }
    _inherits(RoutedApp, _Lightning$Component);
    return _createClass(RoutedApp, [{
      key: "pages",
      get:
      /**
       * Return location where pages need to be stored
       */
      function get() {
        return this.tag('Pages');
      }

      /**
       * Tell router where widgets are stored
       */
    }, {
      key: "widgets",
      get: function get() {
        return this.tag('Widgets');
      }

      /**
       * we MUST register _handleBack method so the Router
       * can override it
       * @private
       */
    }, {
      key: "_handleBack",
      value: function _handleBack() {}

      /**
       * We MUST return Router.activePage() so the new Page
       * can listen to the remote-control.
       */
    }, {
      key: "_getFocused",
      value: function _getFocused() {
        return Router.getActivePage();
      }
    }], [{
      key: "_template",
      value: function _template() {
        return {
          Pages: {
            forceZIndexContext: true
          },
          /**
           * This is a default Loading page that will be made visible
           * during data-provider on() you CAN override in child-class
           */
          Loading: {
            rect: true,
            w: 1920,
            h: 1080,
            color: 0xff000000,
            visible: false,
            zIndex: 99,
            Label: {
              mount: 0.5,
              x: 960,
              y: 540,
              text: {
                text: 'Loading..'
              }
            }
          }
        };
      }
    }, {
      key: "_states",
      value: function _states() {
        return [/*#__PURE__*/function (_this) {
          function Loading() {
            _classCallCheck(this, Loading);
            return _callSuper(this, Loading, arguments);
          }
          _inherits(Loading, _this);
          return _createClass(Loading, [{
            key: "$enter",
            value: function $enter() {
              this.tag('Loading').visible = true;
            }
          }, {
            key: "$exit",
            value: function $exit() {
              this.tag('Loading').visible = false;
            }
          }]);
        }(this), /*#__PURE__*/function (_this2) {
          function Widgets() {
            _classCallCheck(this, Widgets);
            return _callSuper(this, Widgets, arguments);
          }
          _inherits(Widgets, _this2);
          return _createClass(Widgets, [{
            key: "$enter",
            value: function $enter(args, widget) {
              // store widget reference
              this._widget = widget;

              // since it's possible that this behaviour
              // is non-remote driven we force a recalculation
              // of the focuspath
              this._refocus();
            }
          }, {
            key: "_getFocused",
            value: function _getFocused() {
              // we delegate focus to selected widget
              // so it can consume remotecontrol presses
              return this._widget;
            }

            // if we want to widget to widget focus delegation
          }, {
            key: "reload",
            value: function reload(widget) {
              this._widget = widget;
              this._refocus();
            }
          }, {
            key: "_handleKey",
            value: function _handleKey() {
              var restoreFocus = routerConfig.get('autoRestoreRemote');
              /**
               * The Router used to delegate focus back to the page instance on
               * every unhandled key. This is barely usefull in any situation
               * so for now we offer the option to explicity turn that behaviour off
               * so we don't don't introduce a breaking change.
               */
              if (!isBoolean(restoreFocus) || restoreFocus === true) {
                Router.focusPage();
              }
            }
          }]);
        }(this)];
      }
    }]);
  }(Lightning$1.Component);

  /*
  rouThor ==[x]
   */
  var navigateQueue = new Map();
  var forcedHash = '';
  var resumeHash = '';

  /**
   * Start routing the app
   * @param config - route config object
   * @param instance - instance of the app
   */
  var startRouter = function startRouter(config, instance) {
    bootRouter(config, instance);
    registerListener();
    start();
  };

  // start translating url
  var start = function start() {
    var hash = (getHash() || '').replace(/^#/, '');
    var bootKey = '$';
    var params = getQueryStringParams(hash);
    var bootRequest = getBootRequest();
    var rootHash = getRootHash();
    var isDirectLoad = hash.indexOf(bootKey) !== -1;

    // prevent direct reload of wildcard routes
    // expect bootComponent
    if (isWildcard.test(hash) && hash !== bootKey) {
      hash = '';
    }

    // store resume point for manual resume
    resumeHash = isDirectLoad ? rootHash : hash || rootHash;
    var ready = function ready() {
      if (!hash && rootHash) {
        if (isString(rootHash)) {
          navigate(rootHash);
        } else if (isFunction(rootHash)) {
          rootHash().then(function (res) {
            if (isObject(res)) {
              navigate(res.path, res.params);
            } else {
              navigate(res);
            }
          });
        }
      } else {
        queue(hash);
        handleHashChange().then(function () {
          app._refocus();
        }).catch(function (e) {
          console.error(e);
        });
      }
    };
    if (routeExists(bootKey)) {
      if (hash && !isDirectLoad) {
        if (!getRouteByHash(hash)) {
          navigate('*', {
            failedHash: hash
          });
          return;
        }
      }
      navigate(bootKey, {
        resume: resumeHash,
        reload: bootKey === hash
      }, false);
    } else if (isFunction(bootRequest)) {
      bootRequest(params).then(function () {
        ready();
      }).catch(function (e) {
        handleBootError(e);
      });
    } else {
      ready();
    }
  };
  var handleBootError = function handleBootError(e) {
    if (routeExists('!')) {
      navigate('!', {
        request: {
          error: e
        }
      });
    } else {
      console.error(e);
    }
  };

  /**
   * start a new request
   * @param url
   * @param args
   * @param store
   */
  var navigate = function navigate(url) {
    var args = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    var store = arguments.length > 2 ? arguments[2] : undefined;
    if (isObject(url)) {
      url = getHashByName(url);
      if (!url) {
        return;
      }
    }
    var hash = getHash();
    if (!mustUpdateLocationHash() && forcedHash) {
      hash = forcedHash;
    }
    if (hash.replace(/^#/, '') !== url) {
      // push request in the queue
      queue(url, args, store);
      if (mustUpdateLocationHash()) {
        setHash(url);
      } else {
        forcedHash = url;
        handleHashChange(url).then(function () {
          app._refocus();
        }).catch(function (e) {
          console.error(e);
        });
      }
    } else if (args.reload) {
      // push request in the queue
      queue(url, args, store);
      handleHashChange(url).then(function () {
        app._refocus();
      }).catch(function (e) {
        console.error(e);
      });
    }
  };
  var queue = function queue(hash) {
    var args = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    var store = arguments.length > 2 ? arguments[2] : undefined;
    hash = cleanHash(hash);
    if (!navigateQueue.has(hash)) {
      var _iterator = _createForOfIteratorHelper(navigateQueue.values()),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var _request = _step.value;
          _request.cancel();
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      var request = createRequest(hash, args, store);
      navigateQueue.set(decodeURIComponent(hash), request);
      return request;
    }
    return false;
  };

  /**
   * Handle change of hash
   * @param override
   * @returns {Promise<void>}
   */
  var handleHashChange = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(override) {
      var hash, queueId, request, route, result, store;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            hash = cleanHash(override || getHash());
            queueId = decodeURIComponent(hash);
            request = navigateQueue.get(queueId); // handle hash updated manually
            if (!request && !navigateQueue.size) {
              request = queue(hash);
            }
            route = getRouteByHash(hash);
            if (route) {
              _context.n = 1;
              break;
            }
            if (routeExists('*')) {
              navigate('*', {
                failedHash: hash
              });
            } else {
              console.error("Unable to navigate to: ".concat(hash));
            }
            return _context.a(2);
          case 1:
            // update current processed request
            request.hash = hash;
            request.route = route;
            _context.n = 2;
            return beforeEachRoute(getActiveHash(), request);
          case 2:
            result = _context.v;
            if (!(result && route.beforeNavigate)) {
              _context.n = 4;
              break;
            }
            _context.n = 3;
            return route.beforeNavigate(getActiveHash(), request);
          case 3:
            result = _context.v;
          case 4:
            if (!isBoolean(result)) {
              _context.n = 6;
              break;
            }
            if (!result) {
              _context.n = 5;
              break;
            }
            return _context.a(2, resolveHashChange(request));
          case 5:
            _context.n = 7;
            break;
          case 6:
            // if navigation guard didn't return true
            // we cancel the current request
            request.cancel();
            navigateQueue.delete(queueId);
            if (isString(result)) {
              navigate(result);
            } else if (isObject(result)) {
              store = true;
              if (isBoolean(result.store)) {
                store = result.store;
              }
              navigate(result.path, result.params, store);
            }
          case 7:
            return _context.a(2);
        }
      }, _callee);
    }));
    return function handleHashChange(_x) {
      return _ref.apply(this, arguments);
    };
  }();

  /**
   * Continue processing the hash change if not blocked
   * by global or local hook
   * @param request - {}
   */
  var resolveHashChange = function resolveHashChange(request) {
    var hash = request.hash;
    var route = request.route;
    var queueId = decodeURIComponent(hash);
    // store last requested hash so we can
    // prevent a route that resolved later
    // from displaying itself
    setLastHash(hash);
    if (route.path) {
      var component = getComponent(route.path);
      // if a hook is provided for the current route
      if (isFunction(route.hook)) {
        var urlParams = getValuesFromHash(hash, route.path);
        var params = {};
        var _iterator2 = _createForOfIteratorHelper(urlParams.keys()),
          _step2;
        try {
          for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
            var key = _step2.value;
            params[key] = urlParams.get(key);
          }
        } catch (err) {
          _iterator2.e(err);
        } finally {
          _iterator2.f();
        }
        route.hook(app, _objectSpread2({}, params));
      }
      // if there is a component attached to the route
      if (component) {
        // force page to root state to prevent shared state issues
        var activePage = getActivePage();
        if (activePage) {
          var keepAlive = keepActivePageAlive(getActiveRoute(), request);
          if (activePage && route.path === getActiveRoute() && !keepAlive) {
            activePage._setState('');
          }
        }
        if (isPage(component)) {
          load(request).then(function () {
            app._refocus();
            navigateQueue.delete(queueId);
          });
        } else {
          // of the component is not a constructor
          // or a Component instance we can assume
          // that it's a dynamic import
          component().then(function (contents) {
            return contents.default;
          }).then(function (module) {
            storeComponent(route.path, module);
            return load(request);
          }).then(function () {
            app._refocus();
            navigateQueue.delete(queueId);
          });
        }
      } else {
        navigateQueue.delete(queueId);
      }
    }
  };

  /**
   * Directional step in history
   * @param level
   */
  var step = function step() {
    var level = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
    if (!level || isNaN(level)) {
      return false;
    }
    var history = getHistory();
    // for now we only support negative numbers
    level = Math.abs(level);

    //Check whether we have any history avaialble or not
    if (history.length) {
      // for now we only support history back
      var route = history.splice(history.length - level, level)[0];
      // store changed history
      setHistory(history);
      return navigate(route.hash, _defineProperty(_defineProperty({}, symbols.backtrack, true), symbols.historyState, route.state), false);
    } else if (routerConfig.get('backtrack')) {
      var hashLastPart = /(\/:?[\w%\s-]+)$/;
      var hash = stripRegex(getHash());
      var floor = getFloor(hash);

      // test if we got deep-linked
      if (floor > 1) {
        while (floor--) {
          // strip of last part
          hash = hash.replace(hashLastPart, '');
          // if we have a configured route
          // we navigate to it
          if (getRouteByHash(hash)) {
            return navigate(hash, _defineProperty({}, symbols.backtrack, true), false);
          }
        }
      }
    }

    // we can't step back past the amount
    // of history entries
    if (level > history.length) {
      if (isFunction(app._handleAppClose)) {
        return app._handleAppClose();
      }
      return app.application.closeApp();
    }
    return false;
  };

  /**
   * Resume Router's page loading process after
   * the BootComponent became visible;
   */
  var resume = function resume() {
    if (isString(resumeHash)) {
      navigate(resumeHash, false);
      resumeHash = '';
    } else if (isFunction(resumeHash)) {
      resumeHash().then(function (res) {
        resumeHash = '';
        if (isObject(res)) {
          navigate(res.path, res.params);
        } else {
          navigate(res);
        }
      });
    } else {
      console.warn('[Router]: resume() called but no hash found');
    }
  };

  /**
   * Force reload active hash
   */
  var reload = function reload() {
    if (!isNavigating()) {
      var hash = getActiveHash();
      navigate(hash, {
        reload: true
      }, false);
    }
  };

  /**
   * Query if the Router is still processing a Request
   * @returns {boolean}
   */
  var isNavigating = function isNavigating() {
    if (navigateQueue.size) {
      var isProcessing = false;
      var _iterator3 = _createForOfIteratorHelper(navigateQueue.values()),
        _step3;
      try {
        for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
          var request = _step3.value;
          if (!request.isCancelled) {
            isProcessing = true;
          }
        }
      } catch (err) {
        _iterator3.e(err);
      } finally {
        _iterator3.f();
      }
      return isProcessing;
    }
    return false;
  };
  var getResumeHash = function getResumeHash() {
    return resumeHash;
  };

  /**
   * By default we return the location hash
   * @returns {string}
   */
  var getHash = function getHash() {
    return document.location.hash;
  };

  /**
   * Update location hash
   * @param url
   */
  var setHash = function setHash(url) {
    document.location.hash = url;
  };

  /**
   * This can be called from the platform / bootstrapper to override
   * the default getting and setting of the hash
   * @param config
   */
  var initRouter = function initRouter(config) {
    if (config.getHash) {
      getHash = config.getHash;
    }
    if (config.setHash) {
      setHash = config.setHash;
    }
  };

  /**
   * On hash change we start processing
   */
  var registerListener = function registerListener() {
    Registry.addEventListener(window, 'hashchange', /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
      var _t;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.p = _context2.n) {
          case 0:
            if (!mustUpdateLocationHash()) {
              _context2.n = 4;
              break;
            }
            _context2.p = 1;
            _context2.n = 2;
            return handleHashChange();
          case 2:
            _context2.n = 4;
            break;
          case 3:
            _context2.p = 3;
            _t = _context2.v;
            console.error(_t);
          case 4:
            return _context2.a(2);
        }
      }, _callee2, null, [[1, 3]]);
    })));
  };

  /**
   * Navigate to root hash
   */
  var root = function root() {
    var rootHash = getRootHash();
    if (isString(rootHash)) {
      navigate(rootHash);
    } else if (isFunction(rootHash)) {
      rootHash().then(function (res) {
        if (isObject(res)) {
          navigate(res.path, res.params);
        } else {
          navigate(res);
        }
      });
    }
  };
  var deletePage = function deletePage(param) {
    deleteCurrentInstance(param);
  };

  // export API
  var Router = {
    startRouter: startRouter,
    navigate: navigate,
    resume: resume,
    step: step,
    go: step,
    back: step.bind(null, -1),
    activePage: getActivePage,
    getActivePage: function getActivePage$1() {
      // warning
      return getActivePage();
    },
    deletePage: deletePage,
    getActiveRoute: getActiveRoute,
    getActiveHash: getActiveHash,
    focusWidget: focusWidget,
    getActiveWidget: getActiveWidget,
    restoreFocus: restoreFocus,
    isNavigating: isNavigating,
    getHistory: getHistory,
    setHistory: setHistory,
    getHistoryState: getHistoryState,
    replaceHistoryState: replaceHistoryState,
    getQueryStringParams: getQueryStringParams,
    reload: reload,
    symbols: symbols,
    App: RoutedApp,
    // keep backwards compatible
    focusPage: restoreFocus,
    root: root,
    /**
     * Deprecated api methods
     */
    setupRoutes: function setupRoutes() {
      console.warn('Router: setupRoutes is deprecated, consolidate your configuration');
      console.warn('https://rdkcentral.github.io/Lightning-SDK/#/plugins/router/configuration');
    },
    on: function on() {
      console.warn('Router.on() is deprecated, consolidate your configuration');
      console.warn('https://rdkcentral.github.io/Lightning-SDK/#/plugins/router/configuration');
    },
    before: function before() {
      console.warn('Router.before() is deprecated, consolidate your configuration');
      console.warn('https://rdkcentral.github.io/Lightning-SDK/#/plugins/router/configuration');
    },
    after: function after() {
      console.warn('Router.after() is deprecated, consolidate your configuration');
      console.warn('https://rdkcentral.github.io/Lightning-SDK/#/plugins/router/configuration');
    }
  };

  /*
   * If not stated otherwise in this file or this component's LICENSE file the
   * following copyright and licenses apply:
   *
   * Copyright 2020 Metrological
   *
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */
  var ApplicationInstance;
  var Launch = (function (App, appSettings, platformSettings, appData) {
    initSettings(appSettings, platformSettings);
    initUtils(platformSettings);
    initStorage();
    // Initialize plugins
    if (platformSettings.plugins) {
      platformSettings.plugins.profile && initProfile(platformSettings.plugins.profile);
      platformSettings.plugins.metrics && initMetrics(platformSettings.plugins.metrics);
      platformSettings.plugins.mediaPlayer && initMediaPlayer(platformSettings.plugins.mediaPlayer);
      platformSettings.plugins.mediaPlayer && initVideoPlayer(platformSettings.plugins.mediaPlayer);
      platformSettings.plugins.ads && initAds(platformSettings.plugins.ads);
      platformSettings.plugins.router && initRouter(platformSettings.plugins.router);
      platformSettings.plugins.tv && initTV(platformSettings.plugins.tv);
      platformSettings.plugins.purchase && initPurchase(platformSettings.plugins.purchase);
      platformSettings.plugins.pin && initPin(platformSettings.plugins.pin);
    }
    var app = Application(App, appData, platformSettings);
    initLightningSdkPlugin.log = Log$1;
    initLightningSdkPlugin.settings = Settings$1;
    initLightningSdkPlugin.ads = Ads;
    initLightningSdkPlugin.lightning = Lightning$1;
    ApplicationInstance = new app(appSettings);
    initLightningSdkPlugin.appInstance = ApplicationInstance;
    return ApplicationInstance;
  });

  /*#__PURE__*/(function (_Lightning$Component) {
    function SubtitleComponent() {
      _classCallCheck(this, SubtitleComponent);
      return _callSuper(this, SubtitleComponent, arguments);
    }
    _inherits(SubtitleComponent, _Lightning$Component);
    return _createClass(SubtitleComponent, [{
      key: "_init",
      value: function _init() {
        var _this = this;
        this._textTextureDefaults = new Lightning$1.textures.TextTexture(this.stage).cloneArgs();
        this.tag('Text').on('txLoaded', function (_ref) {
          var _source = _ref._source;
          _this.w = _source.w + _this.tag('Text').x * 2;
          _this.h = _source.h;
          _this.position();
        });
      }
    }, {
      key: "textFormat",
      get: function get() {
        var textTag = this.tag('Text').text;
        return {
          fontFace: textTag.fontFace || 'sans-serif',
          fontSize: textTag.fontSize,
          lineHeight: textTag.lineHeight,
          textAlign: textTag.textAlign,
          wordWrap: true,
          maxLines: textTag.maxLines
        };
      }
    }, {
      key: "show",
      value: function show() {
        this.visible = true;
      }
    }, {
      key: "hide",
      value: function hide() {
        this.visible = false;
      }
    }, {
      key: "position",
      value: function position() {
        this.x = this._calculateX(this.xPos);
        this.y = this._calculateY(this.yPos);
      }
    }, {
      key: "viewportW",
      get: function get() {
        return this._viewportW || this.application.finalW;
      },
      set: function set(v) {
        this._viewportW = v;
        this.x = this._calculateX(this.xPos);
      }
    }, {
      key: "viewportH",
      get: function get() {
        return this._viewportH || this.application.finalH;
      },
      set: function set(v) {
        this._viewportH = v;
        this.y = this._calculateY(this.yPos);
      }
    }, {
      key: "_calculateX",
      value: function _calculateX(x) {
        if (x === 'center') {
          x = (this.viewportW - this.finalW) / 2;
        } else if (x === 'left') {
          x = 60;
        } else if (x === 'right') {
          x = this.viewportW - this.finalW - 60;
        }
        return x;
      }
    }, {
      key: "xPos",
      get: function get() {
        return this._x || 'center';
      },
      set: function set(v) {
        this._x = v;
        this.x = this._calculateX(v);
      }
    }, {
      key: "_calculateY",
      value: function _calculateY(y) {
        if (y === 'center') {
          return (this.viewportH - this.finalH) / 2;
        } else if (y === 'top') {
          return 60;
        } else if (y === 'bottom') {
          return this.viewportH - this.finalH - 60;
        }
        return y;
      }
    }, {
      key: "yPos",
      get: function get() {
        return this._y || 'bottom';
      },
      set: function set(v) {
        this._y = v;
        this.y = this._calculateY(v);
      }
    }, {
      key: "fontFamily",
      set: function set(v) {
        this.tag('Text').text.fontFace = v;
      }
    }, {
      key: "fontSize",
      set: function set(v) {
        this.tag('Text').text.fontSize = v;
        this.tag('Text').text.lineHeight = v * 1.3;
      }
    }, {
      key: "fontColor",
      set: function set(v) {
        this.tag('Text').color = v;
      }
    }, {
      key: "backgroundColor",
      set: function set(v) {
        this.color = v;
      }
    }, {
      key: "_defineBreakpoint",
      value: function _defineBreakpoint(text, breakpoint) {
        if (breakpoint >= this.maxWidth) return this.maxWidth;
        var info = Lightning$1.textures.TextTexture.renderer(this.stage, this.stage.platform.getDrawingCanvas(), _objectSpread2(_objectSpread2(_objectSpread2(_objectSpread2({}, this._textTextureDefaults), this.textFormat), {
          wordWrapWidth: breakpoint
        }), {}, {
          text: text
        }))._calculateRenderInfo();
        if (info.width <= breakpoint && info.lines.length <= 2) {
          return breakpoint;
        } else {
          return this._defineBreakpoint(text, breakpoint * 1.25);
        }
      }
    }, {
      key: "text",
      set: function set(v) {
        this.alpha = 0;
        if (v && v.length) {
          var breakpoint = this._defineBreakpoint(v, 640);
          this.tag('Text').text.wordWrapWidth = breakpoint;
          this.tag('Text').text = v;
          this.alpha = 1;
        }
      }
    }, {
      key: "textAlign",
      set: function set(v) {
        this._textAlign = v;
        this.tag('Text').text.textAlign = v;
      }
    }, {
      key: "maxWidth",
      get: function get() {
        return (this._maxWidth || 1200) - this.tag('Text').x * 2;
      },
      set: function set(v) {
        this._maxWidth = v;
      }
    }, {
      key: "maxLines",
      set: function set(v) {
        this.tag('Text').text.maxLines = v;
      }
    }], [{
      key: "_template",
      value: function _template() {
        return {
          visible: false,
          rect: true,
          color: 0x90000000,
          shader: {
            type: Lightning$1.shaders.RoundedRectangle,
            radius: 5
          },
          Text: {
            y: 5,
            x: 20,
            text: {
              textColor: 0xffffffff,
              fontSize: 38,
              lineHeight: 38 * 1.4,
              textAlign: 'center',
              wordWrap: true,
              maxLines: 3,
              shadow: true,
              shadowColor: 0xff333333
            }
          }
        };
      }
    }]);
  })(Lightning$1.Component);

  /*! Capacitor: https://capacitorjs.com/ - MIT License */
  var createCapacitorPlatforms = function createCapacitorPlatforms(win) {
    var defaultPlatformMap = new Map();
    defaultPlatformMap.set('web', {
      name: 'web'
    });
    var capPlatforms = win.CapacitorPlatforms || {
      currentPlatform: {
        name: 'web'
      },
      platforms: defaultPlatformMap
    };
    var addPlatform = function addPlatform(name, platform) {
      capPlatforms.platforms.set(name, platform);
    };
    var setPlatform = function setPlatform(name) {
      if (capPlatforms.platforms.has(name)) {
        capPlatforms.currentPlatform = capPlatforms.platforms.get(name);
      }
    };
    capPlatforms.addPlatform = addPlatform;
    capPlatforms.setPlatform = setPlatform;
    return capPlatforms;
  };
  var initPlatforms = function initPlatforms(win) {
    return win.CapacitorPlatforms = createCapacitorPlatforms(win);
  };
  /**
   * @deprecated Set `CapacitorCustomPlatform` on the window object prior to runtime executing in the web app instead
   */
  var CapacitorPlatforms = /*#__PURE__*/initPlatforms(typeof globalThis !== 'undefined' ? globalThis : typeof self !== 'undefined' ? self : typeof window !== 'undefined' ? window : typeof global !== 'undefined' ? global : {});
  /**
   * @deprecated Set `CapacitorCustomPlatform` on the window object prior to runtime executing in the web app instead
   */
  CapacitorPlatforms.addPlatform;
  /**
   * @deprecated Set `CapacitorCustomPlatform` on the window object prior to runtime executing in the web app instead
   */
  CapacitorPlatforms.setPlatform;
  var ExceptionCode;
  (function (ExceptionCode) {
    /**
     * API is not implemented.
     *
     * This usually means the API can't be used because it is not implemented for
     * the current platform.
     */
    ExceptionCode["Unimplemented"] = "UNIMPLEMENTED";
    /**
     * API is not available.
     *
     * This means the API can't be used right now because:
     *   - it is currently missing a prerequisite, such as network connectivity
     *   - it requires a particular platform or browser version
     */
    ExceptionCode["Unavailable"] = "UNAVAILABLE";
  })(ExceptionCode || (ExceptionCode = {}));
  var CapacitorException = /*#__PURE__*/function (_Error) {
    function CapacitorException(message, code, data) {
      var _this;
      _classCallCheck(this, CapacitorException);
      _this = _callSuper(this, CapacitorException, [message]);
      _this.message = message;
      _this.code = code;
      _this.data = data;
      return _this;
    }
    _inherits(CapacitorException, _Error);
    return _createClass(CapacitorException);
  }(/*#__PURE__*/_wrapNativeSuper(Error));
  var getPlatformId = function getPlatformId(win) {
    var _a, _b;
    if (win === null || win === void 0 ? void 0 : win.androidBridge) {
      return 'android';
    } else if ((_b = (_a = win === null || win === void 0 ? void 0 : win.webkit) === null || _a === void 0 ? void 0 : _a.messageHandlers) === null || _b === void 0 ? void 0 : _b.bridge) {
      return 'ios';
    } else {
      return 'web';
    }
  };
  var createCapacitor = function createCapacitor(win) {
    var _a, _b, _c, _d, _e;
    var capCustomPlatform = win.CapacitorCustomPlatform || null;
    var cap = win.Capacitor || {};
    var Plugins = cap.Plugins = cap.Plugins || {};
    /**
     * @deprecated Use `capCustomPlatform` instead, default functions like registerPlugin will function with the new object.
     */
    var capPlatforms = win.CapacitorPlatforms;
    var defaultGetPlatform = function defaultGetPlatform() {
      return capCustomPlatform !== null ? capCustomPlatform.name : getPlatformId(win);
    };
    var getPlatform = ((_a = capPlatforms === null || capPlatforms === void 0 ? void 0 : capPlatforms.currentPlatform) === null || _a === void 0 ? void 0 : _a.getPlatform) || defaultGetPlatform;
    var defaultIsNativePlatform = function defaultIsNativePlatform() {
      return getPlatform() !== 'web';
    };
    var isNativePlatform = ((_b = capPlatforms === null || capPlatforms === void 0 ? void 0 : capPlatforms.currentPlatform) === null || _b === void 0 ? void 0 : _b.isNativePlatform) || defaultIsNativePlatform;
    var defaultIsPluginAvailable = function defaultIsPluginAvailable(pluginName) {
      var plugin = registeredPlugins.get(pluginName);
      if (plugin === null || plugin === void 0 ? void 0 : plugin.platforms.has(getPlatform())) {
        // JS implementation available for the current platform.
        return true;
      }
      if (getPluginHeader(pluginName)) {
        // Native implementation available.
        return true;
      }
      return false;
    };
    var isPluginAvailable = ((_c = capPlatforms === null || capPlatforms === void 0 ? void 0 : capPlatforms.currentPlatform) === null || _c === void 0 ? void 0 : _c.isPluginAvailable) || defaultIsPluginAvailable;
    var defaultGetPluginHeader = function defaultGetPluginHeader(pluginName) {
      var _a;
      return (_a = cap.PluginHeaders) === null || _a === void 0 ? void 0 : _a.find(function (h) {
        return h.name === pluginName;
      });
    };
    var getPluginHeader = ((_d = capPlatforms === null || capPlatforms === void 0 ? void 0 : capPlatforms.currentPlatform) === null || _d === void 0 ? void 0 : _d.getPluginHeader) || defaultGetPluginHeader;
    var handleError = function handleError(err) {
      return win.console.error(err);
    };
    var pluginMethodNoop = function pluginMethodNoop(_target, prop, pluginName) {
      return Promise.reject("".concat(pluginName, " does not have an implementation of \"").concat(prop, "\"."));
    };
    var registeredPlugins = new Map();
    var defaultRegisterPlugin = function defaultRegisterPlugin(pluginName) {
      var jsImplementations = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      var registeredPlugin = registeredPlugins.get(pluginName);
      if (registeredPlugin) {
        console.warn("Capacitor plugin \"".concat(pluginName, "\" already registered. Cannot register plugins twice."));
        return registeredPlugin.proxy;
      }
      var platform = getPlatform();
      var pluginHeader = getPluginHeader(pluginName);
      var jsImplementation;
      var loadPluginImplementation = /*#__PURE__*/function () {
        var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
          var _t, _t2;
          return _regenerator().w(function (_context) {
            while (1) switch (_context.n) {
              case 0:
                if (!(!jsImplementation && platform in jsImplementations)) {
                  _context.n = 4;
                  break;
                }
                if (!(typeof jsImplementations[platform] === 'function')) {
                  _context.n = 2;
                  break;
                }
                _context.n = 1;
                return jsImplementations[platform]();
              case 1:
                _t = jsImplementation = _context.v;
                _context.n = 3;
                break;
              case 2:
                _t = jsImplementation = jsImplementations[platform];
              case 3:
                jsImplementation = _t;
                _context.n = 8;
                break;
              case 4:
                if (!(capCustomPlatform !== null && !jsImplementation && 'web' in jsImplementations)) {
                  _context.n = 8;
                  break;
                }
                if (!(typeof jsImplementations['web'] === 'function')) {
                  _context.n = 6;
                  break;
                }
                _context.n = 5;
                return jsImplementations['web']();
              case 5:
                _t2 = jsImplementation = _context.v;
                _context.n = 7;
                break;
              case 6:
                _t2 = jsImplementation = jsImplementations['web'];
              case 7:
                jsImplementation = _t2;
              case 8:
                return _context.a(2, jsImplementation);
            }
          }, _callee);
        }));
        return function loadPluginImplementation() {
          return _ref.apply(this, arguments);
        };
      }();
      var createPluginMethod = function createPluginMethod(impl, prop) {
        var _a, _b;
        if (pluginHeader) {
          var methodHeader = pluginHeader === null || pluginHeader === void 0 ? void 0 : pluginHeader.methods.find(function (m) {
            return prop === m.name;
          });
          if (methodHeader) {
            if (methodHeader.rtype === 'promise') {
              return function (options) {
                return cap.nativePromise(pluginName, prop.toString(), options);
              };
            } else {
              return function (options, callback) {
                return cap.nativeCallback(pluginName, prop.toString(), options, callback);
              };
            }
          } else if (impl) {
            return (_a = impl[prop]) === null || _a === void 0 ? void 0 : _a.bind(impl);
          }
        } else if (impl) {
          return (_b = impl[prop]) === null || _b === void 0 ? void 0 : _b.bind(impl);
        } else {
          throw new CapacitorException("\"".concat(pluginName, "\" plugin is not implemented on ").concat(platform), ExceptionCode.Unimplemented);
        }
      };
      var createPluginMethodWrapper = function createPluginMethodWrapper(prop) {
        var remove;
        var wrapper = function wrapper() {
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          var p = loadPluginImplementation().then(function (impl) {
            var fn = createPluginMethod(impl, prop);
            if (fn) {
              var _p = fn.apply(void 0, args);
              remove = _p === null || _p === void 0 ? void 0 : _p.remove;
              return _p;
            } else {
              throw new CapacitorException("\"".concat(pluginName, ".").concat(prop, "()\" is not implemented on ").concat(platform), ExceptionCode.Unimplemented);
            }
          });
          if (prop === 'addListener') {
            p.remove = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
              return _regenerator().w(function (_context2) {
                while (1) switch (_context2.n) {
                  case 0:
                    return _context2.a(2, remove());
                }
              }, _callee2);
            }));
          }
          return p;
        };
        // Some flair ✨
        wrapper.toString = function () {
          return "".concat(prop.toString(), "() { [capacitor code] }");
        };
        Object.defineProperty(wrapper, 'name', {
          value: prop,
          writable: false,
          configurable: false
        });
        return wrapper;
      };
      var addListener = createPluginMethodWrapper('addListener');
      var removeListener = createPluginMethodWrapper('removeListener');
      var addListenerNative = function addListenerNative(eventName, callback) {
        var call = addListener({
          eventName: eventName
        }, callback);
        var remove = /*#__PURE__*/function () {
          var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
            var callbackId;
            return _regenerator().w(function (_context3) {
              while (1) switch (_context3.n) {
                case 0:
                  _context3.n = 1;
                  return call;
                case 1:
                  callbackId = _context3.v;
                  removeListener({
                    eventName: eventName,
                    callbackId: callbackId
                  }, callback);
                case 2:
                  return _context3.a(2);
              }
            }, _callee3);
          }));
          return function remove() {
            return _ref3.apply(this, arguments);
          };
        }();
        var p = new Promise(function (resolve) {
          return call.then(function () {
            return resolve({
              remove: remove
            });
          });
        });
        p.remove = /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
          return _regenerator().w(function (_context4) {
            while (1) switch (_context4.n) {
              case 0:
                console.warn("Using addListener() without 'await' is deprecated.");
                _context4.n = 1;
                return remove();
              case 1:
                return _context4.a(2);
            }
          }, _callee4);
        }));
        return p;
      };
      var proxy = new Proxy({}, {
        get: function get(_, prop) {
          switch (prop) {
            // https://github.com/facebook/react/issues/20030
            case '$$typeof':
              return undefined;
            case 'toJSON':
              return function () {
                return {};
              };
            case 'addListener':
              return pluginHeader ? addListenerNative : addListener;
            case 'removeListener':
              return removeListener;
            default:
              return createPluginMethodWrapper(prop);
          }
        }
      });
      Plugins[pluginName] = proxy;
      registeredPlugins.set(pluginName, {
        name: pluginName,
        proxy: proxy,
        platforms: new Set([].concat(_toConsumableArray(Object.keys(jsImplementations)), _toConsumableArray(pluginHeader ? [platform] : [])))
      });
      return proxy;
    };
    var registerPlugin = ((_e = capPlatforms === null || capPlatforms === void 0 ? void 0 : capPlatforms.currentPlatform) === null || _e === void 0 ? void 0 : _e.registerPlugin) || defaultRegisterPlugin;
    // Add in convertFileSrc for web, it will already be available in native context
    if (!cap.convertFileSrc) {
      cap.convertFileSrc = function (filePath) {
        return filePath;
      };
    }
    cap.getPlatform = getPlatform;
    cap.handleError = handleError;
    cap.isNativePlatform = isNativePlatform;
    cap.isPluginAvailable = isPluginAvailable;
    cap.pluginMethodNoop = pluginMethodNoop;
    cap.registerPlugin = registerPlugin;
    cap.Exception = CapacitorException;
    cap.DEBUG = !!cap.DEBUG;
    cap.isLoggingEnabled = !!cap.isLoggingEnabled;
    // Deprecated props
    cap.platform = cap.getPlatform();
    cap.isNative = cap.isNativePlatform();
    return cap;
  };
  var initCapacitorGlobal = function initCapacitorGlobal(win) {
    return win.Capacitor = createCapacitor(win);
  };
  var Capacitor = /*#__PURE__*/initCapacitorGlobal(typeof globalThis !== 'undefined' ? globalThis : typeof self !== 'undefined' ? self : typeof window !== 'undefined' ? window : typeof global !== 'undefined' ? global : {});
  var registerPlugin = Capacitor.registerPlugin;
  /**
   * @deprecated Provided for backwards compatibility for Capacitor v2 plugins.
   * Capacitor v3 plugins should import the plugin directly. This "Plugins"
   * export is deprecated in v3, and will be removed in v4.
   */
  Capacitor.Plugins;

  /**
   * Base class web plugins should extend.
   */
  var WebPlugin = /*#__PURE__*/function () {
    function WebPlugin(config) {
      _classCallCheck(this, WebPlugin);
      this.listeners = {};
      this.windowListeners = {};
      if (config) {
        // TODO: add link to upgrade guide
        console.warn("Capacitor WebPlugin \"".concat(config.name, "\" config object was deprecated in v3 and will be removed in v4."));
        this.config = config;
      }
    }
    return _createClass(WebPlugin, [{
      key: "addListener",
      value: function addListener(eventName, listenerFunc) {
        var _this2 = this;
        var listeners = this.listeners[eventName];
        if (!listeners) {
          this.listeners[eventName] = [];
        }
        this.listeners[eventName].push(listenerFunc);
        // If we haven't added a window listener for this event and it requires one,
        // go ahead and add it
        var windowListener = this.windowListeners[eventName];
        if (windowListener && !windowListener.registered) {
          this.addWindowListener(windowListener);
        }
        var remove = /*#__PURE__*/function () {
          var _ref5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
            return _regenerator().w(function (_context5) {
              while (1) switch (_context5.n) {
                case 0:
                  return _context5.a(2, _this2.removeListener(eventName, listenerFunc));
              }
            }, _callee5);
          }));
          return function remove() {
            return _ref5.apply(this, arguments);
          };
        }();
        var p = Promise.resolve({
          remove: remove
        });
        Object.defineProperty(p, 'remove', {
          value: function () {
            var _value = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
              return _regenerator().w(function (_context6) {
                while (1) switch (_context6.n) {
                  case 0:
                    console.warn("Using addListener() without 'await' is deprecated.");
                    _context6.n = 1;
                    return remove();
                  case 1:
                    return _context6.a(2);
                }
              }, _callee6);
            }));
            function value() {
              return _value.apply(this, arguments);
            }
            return value;
          }()
        });
        return p;
      }
    }, {
      key: "removeAllListeners",
      value: function () {
        var _removeAllListeners = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7() {
          var listener;
          return _regenerator().w(function (_context7) {
            while (1) switch (_context7.n) {
              case 0:
                this.listeners = {};
                for (listener in this.windowListeners) {
                  this.removeWindowListener(this.windowListeners[listener]);
                }
                this.windowListeners = {};
              case 1:
                return _context7.a(2);
            }
          }, _callee7, this);
        }));
        function removeAllListeners() {
          return _removeAllListeners.apply(this, arguments);
        }
        return removeAllListeners;
      }()
    }, {
      key: "notifyListeners",
      value: function notifyListeners(eventName, data) {
        var listeners = this.listeners[eventName];
        if (listeners) {
          listeners.forEach(function (listener) {
            return listener(data);
          });
        }
      }
    }, {
      key: "hasListeners",
      value: function hasListeners(eventName) {
        return !!this.listeners[eventName].length;
      }
    }, {
      key: "registerWindowListener",
      value: function registerWindowListener(windowEventName, pluginEventName) {
        var _this3 = this;
        this.windowListeners[pluginEventName] = {
          registered: false,
          windowEventName: windowEventName,
          pluginEventName: pluginEventName,
          handler: function handler(event) {
            _this3.notifyListeners(pluginEventName, event);
          }
        };
      }
    }, {
      key: "unimplemented",
      value: function unimplemented() {
        var msg = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'not implemented';
        return new Capacitor.Exception(msg, ExceptionCode.Unimplemented);
      }
    }, {
      key: "unavailable",
      value: function unavailable() {
        var msg = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'not available';
        return new Capacitor.Exception(msg, ExceptionCode.Unavailable);
      }
    }, {
      key: "removeListener",
      value: function () {
        var _removeListener = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(eventName, listenerFunc) {
          var listeners, index;
          return _regenerator().w(function (_context8) {
            while (1) switch (_context8.n) {
              case 0:
                listeners = this.listeners[eventName];
                if (listeners) {
                  _context8.n = 1;
                  break;
                }
                return _context8.a(2);
              case 1:
                index = listeners.indexOf(listenerFunc);
                this.listeners[eventName].splice(index, 1);
                // If there are no more listeners for this type of event,
                // remove the window listener
                if (!this.listeners[eventName].length) {
                  this.removeWindowListener(this.windowListeners[eventName]);
                }
              case 2:
                return _context8.a(2);
            }
          }, _callee8, this);
        }));
        function removeListener(_x, _x2) {
          return _removeListener.apply(this, arguments);
        }
        return removeListener;
      }()
    }, {
      key: "addWindowListener",
      value: function addWindowListener(handle) {
        window.addEventListener(handle.windowEventName, handle.handler);
        handle.registered = true;
      }
    }, {
      key: "removeWindowListener",
      value: function removeWindowListener(handle) {
        if (!handle) {
          return;
        }
        window.removeEventListener(handle.windowEventName, handle.handler);
        handle.registered = false;
      }
    }]);
  }();
  /******** END WEB VIEW PLUGIN ********/
  /******** COOKIES PLUGIN ********/
  /**
   * Safely web encode a string value (inspired by js-cookie)
   * @param str The string value to encode
   */
  var encode = function encode(str) {
    return encodeURIComponent(str).replace(/%(2[346B]|5E|60|7C)/g, decodeURIComponent).replace(/[()]/g, escape);
  };
  /**
   * Safely web decode a string value (inspired by js-cookie)
   * @param str The string value to decode
   */
  var decode = function decode(str) {
    return str.replace(/(%[\dA-F]{2})+/gi, decodeURIComponent);
  };
  var CapacitorCookiesPluginWeb = /*#__PURE__*/function (_WebPlugin) {
    function CapacitorCookiesPluginWeb() {
      _classCallCheck(this, CapacitorCookiesPluginWeb);
      return _callSuper(this, CapacitorCookiesPluginWeb, arguments);
    }
    _inherits(CapacitorCookiesPluginWeb, _WebPlugin);
    return _createClass(CapacitorCookiesPluginWeb, [{
      key: "getCookies",
      value: function () {
        var _getCookies = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9() {
          var cookies, cookieMap;
          return _regenerator().w(function (_context9) {
            while (1) switch (_context9.n) {
              case 0:
                cookies = document.cookie;
                cookieMap = {};
                cookies.split(';').forEach(function (cookie) {
                  if (cookie.length <= 0) return;
                  // Replace first "=" with CAP_COOKIE to prevent splitting on additional "="
                  var _cookie$replace$split = cookie.replace(/=/, 'CAP_COOKIE').split('CAP_COOKIE'),
                    _cookie$replace$split2 = _slicedToArray(_cookie$replace$split, 2),
                    key = _cookie$replace$split2[0],
                    value = _cookie$replace$split2[1];
                  key = decode(key).trim();
                  value = decode(value).trim();
                  cookieMap[key] = value;
                });
                return _context9.a(2, cookieMap);
            }
          }, _callee9);
        }));
        function getCookies() {
          return _getCookies.apply(this, arguments);
        }
        return getCookies;
      }()
    }, {
      key: "setCookie",
      value: function () {
        var _setCookie = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(options) {
          var encodedKey, encodedValue, expires, path, domain, _t3;
          return _regenerator().w(function (_context0) {
            while (1) switch (_context0.p = _context0.n) {
              case 0:
                _context0.p = 0;
                // Safely Encoded Key/Value
                encodedKey = encode(options.key);
                encodedValue = encode(options.value); // Clean & sanitize options
                expires = "; expires=".concat((options.expires || '').replace('expires=', '')); // Default is "; expires="
                path = (options.path || '/').replace('path=', ''); // Default is "path=/"
                domain = options.url != null && options.url.length > 0 ? "domain=".concat(options.url) : '';
                document.cookie = "".concat(encodedKey, "=").concat(encodedValue || '').concat(expires, "; path=").concat(path, "; ").concat(domain, ";");
                _context0.n = 2;
                break;
              case 1:
                _context0.p = 1;
                _t3 = _context0.v;
                return _context0.a(2, Promise.reject(_t3));
              case 2:
                return _context0.a(2);
            }
          }, _callee0, null, [[0, 1]]);
        }));
        function setCookie(_x3) {
          return _setCookie.apply(this, arguments);
        }
        return setCookie;
      }()
    }, {
      key: "deleteCookie",
      value: function () {
        var _deleteCookie = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(options) {
          var _t4;
          return _regenerator().w(function (_context1) {
            while (1) switch (_context1.p = _context1.n) {
              case 0:
                _context1.p = 0;
                document.cookie = "".concat(options.key, "=; Max-Age=0");
                _context1.n = 2;
                break;
              case 1:
                _context1.p = 1;
                _t4 = _context1.v;
                return _context1.a(2, Promise.reject(_t4));
              case 2:
                return _context1.a(2);
            }
          }, _callee1, null, [[0, 1]]);
        }));
        function deleteCookie(_x4) {
          return _deleteCookie.apply(this, arguments);
        }
        return deleteCookie;
      }()
    }, {
      key: "clearCookies",
      value: function () {
        var _clearCookies = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10() {
          var cookies, _iterator, _step, cookie, _t5;
          return _regenerator().w(function (_context10) {
            while (1) switch (_context10.p = _context10.n) {
              case 0:
                _context10.p = 0;
                cookies = document.cookie.split(';') || [];
                _iterator = _createForOfIteratorHelper(cookies);
                try {
                  for (_iterator.s(); !(_step = _iterator.n()).done;) {
                    cookie = _step.value;
                    document.cookie = cookie.replace(/^ +/, '').replace(/=.*/, "=;expires=".concat(new Date().toUTCString(), ";path=/"));
                  }
                } catch (err) {
                  _iterator.e(err);
                } finally {
                  _iterator.f();
                }
                _context10.n = 2;
                break;
              case 1:
                _context10.p = 1;
                _t5 = _context10.v;
                return _context10.a(2, Promise.reject(_t5));
              case 2:
                return _context10.a(2);
            }
          }, _callee10, null, [[0, 1]]);
        }));
        function clearCookies() {
          return _clearCookies.apply(this, arguments);
        }
        return clearCookies;
      }()
    }, {
      key: "clearAllCookies",
      value: function () {
        var _clearAllCookies = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11() {
          var _t6;
          return _regenerator().w(function (_context11) {
            while (1) switch (_context11.p = _context11.n) {
              case 0:
                _context11.p = 0;
                _context11.n = 1;
                return this.clearCookies();
              case 1:
                _context11.n = 3;
                break;
              case 2:
                _context11.p = 2;
                _t6 = _context11.v;
                return _context11.a(2, Promise.reject(_t6));
              case 3:
                return _context11.a(2);
            }
          }, _callee11, this, [[0, 2]]);
        }));
        function clearAllCookies() {
          return _clearAllCookies.apply(this, arguments);
        }
        return clearAllCookies;
      }()
    }]);
  }(WebPlugin);
  registerPlugin('CapacitorCookies', {
    web: function web() {
      return new CapacitorCookiesPluginWeb();
    }
  });
  // UTILITY FUNCTIONS
  /**
   * Read in a Blob value and return it as a base64 string
   * @param blob The blob value to convert to a base64 string
   */
  var readBlobAsBase64 = /*#__PURE__*/function () {
    var _ref6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12(blob) {
      return _regenerator().w(function (_context12) {
        while (1) switch (_context12.n) {
          case 0:
            return _context12.a(2, new Promise(function (resolve, reject) {
              var reader = new FileReader();
              reader.onload = function () {
                var base64String = reader.result;
                // remove prefix "data:application/pdf;base64,"
                resolve(base64String.indexOf(',') >= 0 ? base64String.split(',')[1] : base64String);
              };
              reader.onerror = function (error) {
                return reject(error);
              };
              reader.readAsDataURL(blob);
            }));
        }
      }, _callee12);
    }));
    return function readBlobAsBase64(_x5) {
      return _ref6.apply(this, arguments);
    };
  }();
  /**
   * Normalize an HttpHeaders map by lowercasing all of the values
   * @param headers The HttpHeaders object to normalize
   */
  var normalizeHttpHeaders = function normalizeHttpHeaders() {
    var headers = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    var originalKeys = Object.keys(headers);
    var loweredKeys = Object.keys(headers).map(function (k) {
      return k.toLocaleLowerCase();
    });
    var normalized = loweredKeys.reduce(function (acc, key, index) {
      acc[key] = headers[originalKeys[index]];
      return acc;
    }, {});
    return normalized;
  };
  /**
   * Builds a string of url parameters that
   * @param params A map of url parameters
   * @param shouldEncode true if you should encodeURIComponent() the values (true by default)
   */
  var buildUrlParams = function buildUrlParams(params) {
    var shouldEncode = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : true;
    if (!params) return null;
    var output = Object.entries(params).reduce(function (accumulator, entry) {
      var _entry = _slicedToArray(entry, 2),
        key = _entry[0],
        value = _entry[1];
      var encodedValue;
      var item;
      if (Array.isArray(value)) {
        item = '';
        value.forEach(function (str) {
          encodedValue = shouldEncode ? encodeURIComponent(str) : str;
          item += "".concat(key, "=").concat(encodedValue, "&");
        });
        // last character will always be "&" so slice it off
        item.slice(0, -1);
      } else {
        encodedValue = shouldEncode ? encodeURIComponent(value) : value;
        item = "".concat(key, "=").concat(encodedValue);
      }
      return "".concat(accumulator, "&").concat(item);
    }, '');
    // Remove initial "&" from the reduce
    return output.substr(1);
  };
  /**
   * Build the RequestInit object based on the options passed into the initial request
   * @param options The Http plugin options
   * @param extra Any extra RequestInit values
   */
  var buildRequestInit = function buildRequestInit(options) {
    var extra = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    var output = Object.assign({
      method: options.method || 'GET',
      headers: options.headers
    }, extra);
    // Get the content-type
    var headers = normalizeHttpHeaders(options.headers);
    var type = headers['content-type'] || '';
    // If body is already a string, then pass it through as-is.
    if (typeof options.data === 'string') {
      output.body = options.data;
    }
    // Build request initializers based off of content-type
    else if (type.includes('application/x-www-form-urlencoded')) {
      var params = new URLSearchParams();
      for (var _i = 0, _Object$entries = Object.entries(options.data || {}); _i < _Object$entries.length; _i++) {
        var _Object$entries$_i = _slicedToArray(_Object$entries[_i], 2),
          key = _Object$entries$_i[0],
          value = _Object$entries$_i[1];
        params.set(key, value);
      }
      output.body = params.toString();
    } else if (type.includes('multipart/form-data') || options.data instanceof FormData) {
      var form = new FormData();
      if (options.data instanceof FormData) {
        options.data.forEach(function (value, key) {
          form.append(key, value);
        });
      } else {
        for (var _i2 = 0, _Object$keys = Object.keys(options.data); _i2 < _Object$keys.length; _i2++) {
          var _key2 = _Object$keys[_i2];
          form.append(_key2, options.data[_key2]);
        }
      }
      output.body = form;
      var _headers = new Headers(output.headers);
      _headers.delete('content-type'); // content-type will be set by `window.fetch` to includy boundary
      output.headers = _headers;
    } else if (type.includes('application/json') || _typeof(options.data) === 'object') {
      output.body = JSON.stringify(options.data);
    }
    return output;
  };
  // WEB IMPLEMENTATION
  var CapacitorHttpPluginWeb = /*#__PURE__*/function (_WebPlugin2) {
    function CapacitorHttpPluginWeb() {
      _classCallCheck(this, CapacitorHttpPluginWeb);
      return _callSuper(this, CapacitorHttpPluginWeb, arguments);
    }
    _inherits(CapacitorHttpPluginWeb, _WebPlugin2);
    return _createClass(CapacitorHttpPluginWeb, [{
      key: "request",
      value: (
      /**
       * Perform an Http request given a set of options
       * @param options Options to build the HTTP request
       */
      function () {
        var _request = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13(options) {
          var requestInit, urlParams, url, response, contentType, _ref7, _ref7$responseType, responseType, data, blob, headers, _t7;
          return _regenerator().w(function (_context13) {
            while (1) switch (_context13.n) {
              case 0:
                requestInit = buildRequestInit(options, options.webFetchExtra);
                urlParams = buildUrlParams(options.params, options.shouldEncodeUrlParams);
                url = urlParams ? "".concat(options.url, "?").concat(urlParams) : options.url;
                _context13.n = 1;
                return fetch(url, requestInit);
              case 1:
                response = _context13.v;
                contentType = response.headers.get('content-type') || ''; // Default to 'text' responseType so no parsing happens
                _ref7 = response.ok ? options : {}, _ref7$responseType = _ref7.responseType, responseType = _ref7$responseType === void 0 ? 'text' : _ref7$responseType; // If the response content-type is json, force the response to be json
                if (contentType.includes('application/json')) {
                  responseType = 'json';
                }
                _t7 = responseType;
                _context13.n = _t7 === 'arraybuffer' ? 2 : _t7 === 'blob' ? 2 : _t7 === 'json' ? 5 : _t7 === 'document' ? 7 : _t7 === 'text' ? 7 : 7;
                break;
              case 2:
                _context13.n = 3;
                return response.blob();
              case 3:
                blob = _context13.v;
                _context13.n = 4;
                return readBlobAsBase64(blob);
              case 4:
                data = _context13.v;
                return _context13.a(3, 9);
              case 5:
                _context13.n = 6;
                return response.json();
              case 6:
                data = _context13.v;
                return _context13.a(3, 9);
              case 7:
                _context13.n = 8;
                return response.text();
              case 8:
                data = _context13.v;
              case 9:
                // Convert fetch headers to Capacitor HttpHeaders
                headers = {};
                response.headers.forEach(function (value, key) {
                  headers[key] = value;
                });
                return _context13.a(2, {
                  data: data,
                  headers: headers,
                  status: response.status,
                  url: response.url
                });
            }
          }, _callee13);
        }));
        function request(_x6) {
          return _request.apply(this, arguments);
        }
        return request;
      }()
      /**
       * Perform an Http GET request given a set of options
       * @param options Options to build the HTTP request
       */
      )
    }, {
      key: "get",
      value: (function () {
        var _get = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14(options) {
          return _regenerator().w(function (_context14) {
            while (1) switch (_context14.n) {
              case 0:
                return _context14.a(2, this.request(Object.assign(Object.assign({}, options), {
                  method: 'GET'
                })));
            }
          }, _callee14, this);
        }));
        function get(_x7) {
          return _get.apply(this, arguments);
        }
        return get;
      }()
      /**
       * Perform an Http POST request given a set of options
       * @param options Options to build the HTTP request
       */
      )
    }, {
      key: "post",
      value: (function () {
        var _post = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15(options) {
          return _regenerator().w(function (_context15) {
            while (1) switch (_context15.n) {
              case 0:
                return _context15.a(2, this.request(Object.assign(Object.assign({}, options), {
                  method: 'POST'
                })));
            }
          }, _callee15, this);
        }));
        function post(_x8) {
          return _post.apply(this, arguments);
        }
        return post;
      }()
      /**
       * Perform an Http PUT request given a set of options
       * @param options Options to build the HTTP request
       */
      )
    }, {
      key: "put",
      value: (function () {
        var _put = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16(options) {
          return _regenerator().w(function (_context16) {
            while (1) switch (_context16.n) {
              case 0:
                return _context16.a(2, this.request(Object.assign(Object.assign({}, options), {
                  method: 'PUT'
                })));
            }
          }, _callee16, this);
        }));
        function put(_x9) {
          return _put.apply(this, arguments);
        }
        return put;
      }()
      /**
       * Perform an Http PATCH request given a set of options
       * @param options Options to build the HTTP request
       */
      )
    }, {
      key: "patch",
      value: (function () {
        var _patch = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17(options) {
          return _regenerator().w(function (_context17) {
            while (1) switch (_context17.n) {
              case 0:
                return _context17.a(2, this.request(Object.assign(Object.assign({}, options), {
                  method: 'PATCH'
                })));
            }
          }, _callee17, this);
        }));
        function patch(_x0) {
          return _patch.apply(this, arguments);
        }
        return patch;
      }()
      /**
       * Perform an Http DELETE request given a set of options
       * @param options Options to build the HTTP request
       */
      )
    }, {
      key: "delete",
      value: (function () {
        var _delete2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18(options) {
          return _regenerator().w(function (_context18) {
            while (1) switch (_context18.n) {
              case 0:
                return _context18.a(2, this.request(Object.assign(Object.assign({}, options), {
                  method: 'DELETE'
                })));
            }
          }, _callee18, this);
        }));
        function _delete(_x1) {
          return _delete2.apply(this, arguments);
        }
        return _delete;
      }())
    }]);
  }(WebPlugin);
  registerPlugin('CapacitorHttp', {
    web: function web() {
      return new CapacitorHttpPluginWeb();
    }
  });

  var App$1 = registerPlugin('App', {
    web: function web$1() {
      return Promise.resolve().then(function () { return web; }).then(function (m) {
        return new m.AppWeb();
      });
    }
  });

  var manualRefreshVersion = 0;
  var bumpImageCacheVersion = function bumpImageCacheVersion() {
    manualRefreshVersion++;
  };
  var getFreshImage = function getFreshImage(url, dateString) {
    if (!url) return '';
    // Ventana estable de 5 minutos para vivos (o más reciente si LastActivityAt cambió hace segundos)
    var fiveMinBucket = Math.floor(Date.now() / (5 * 60 * 1000));
    var parsed = dateString ? new Date(dateString).getTime() : 0;
    var datePart = !isNaN(parsed) && parsed > 0 ? parsed : 0;
    var token = "".concat(datePart, "_").concat(fiveMinBucket, "_").concat(manualRefreshVersion);
    var separator = url.indexOf('?') !== -1 ? '&' : '?';
    return "".concat(url).concat(separator, "t=").concat(token);
  };
  var formatBannerUrl = function formatBannerUrl(bannerUrl) {
    if (!bannerUrl) return '';
    var base = bannerUrl.split('=')[0];
    return "".concat(base, "=w1060-fcrop64=1,00005a57ffffa5a8-k-c0xffffffff-no-nd-rj");
  };

  /**
   * Optimiza imágenes para Smart TV y evita miniaturas congeladas en radios 24/7:
   * - En zappingstream.com (web) el navegador pide directo a YouTube; en TV pasamos por wsrv.nl (WebGL CORS).
   * - wsrv.nl cachea por defecto hasta 1 año si la URL no cambia, y en radios 24/7 LastActivityAt no cambia.
   * - Agregamos una ventana temporal estable (5 min en vivos, 1 h en logos/portadas + botón Actualizar)
   *   para romper la caché vieja de wsrv.nl sin recargar texturas mientras se hace scroll.
   */
  var getOptimizedImageUrl = function getOptimizedImageUrl(url) {
    var width = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 340;
    var dateString = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
    var quality = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 78;
    if (!url) return '';
    var isYtVideoThumb = /(maxresdefault|hqdefault|sddefault|mqdefault)(_live)?\.jpg/i.test(url);
    var useHqThumb = isYtVideoThumb && width > 380;
    var src = isYtVideoThumb ? url.replace(/(maxresdefault|hqdefault|sddefault|mqdefault)(_live)?\.jpg/i, useHqThumb ? 'hqdefault$2.jpg' : 'mqdefault$2.jpg') : url;
    if (dateString) {
      src = getFreshImage(src, dateString);
    } else {
      var hourBucket = Math.floor(Date.now() / (60 * 60 * 1000));
      var separator = src.indexOf('?') !== -1 ? '&' : '?';
      src = "".concat(src).concat(separator, "t=").concat(hourBucket, "_").concat(manualRefreshVersion);
    }
    if (src.indexOf('ytimg.com') !== -1 || src.indexOf('youtube.com') !== -1 || src.indexOf('ggpht.com') !== -1 || src.indexOf('googleusercontent.com') !== -1) {
      // hqdefault.jpg es 4:3 con barras negras arriba/abajo; fit=cover a 16:9 las recorta limpio
      var crop16x9 = useHqThumb ? "&h=".concat(Math.round(width * 9 / 16), "&fit=cover") : '';
      return "https://wsrv.nl/?url=".concat(encodeURIComponent(src), "&w=").concat(width).concat(crop16x9, "&q=").concat(quality, "&output=jpg");
    }
    return src;
  };
  var formatTimeOnly = function formatTimeOnly(dateString) {
    if (!dateString) return '--:--';
    var date = new Date(dateString);
    if (isNaN(date.getTime())) return '--:--';
    return date.toLocaleTimeString('es-AR', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };
  var isSameLocalDay = function isSameLocalDay(dateA, dateB) {
    if (!dateA || !dateB) return false;
    return dateA.getFullYear() === dateB.getFullYear() && dateA.getMonth() === dateB.getMonth() && dateA.getDate() === dateB.getDate();
  };
  var getYoutubeChannelUrl = function getYoutubeChannelUrl(channel) {
    if (!channel) return 'https://www.youtube.com';
    var raw = String(channel.ChannelUrl || channel.ChannelLiveUrl || '').trim();
    if (raw) {
      return raw.replace(/\/(live|streams|featured)\/?$/i, '');
    }
    if (channel.ChannelName) {
      return "https://www.youtube.com/results?search_query=".concat(encodeURIComponent(channel.ChannelName));
    }
    return 'https://www.youtube.com';
  };
  var formatYoutubeDisplayUrl = function formatYoutubeDisplayUrl(url) {
    if (!url) return 'youtube.com';
    var clean = String(url).replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');
    try {
      clean = decodeURIComponent(clean);
    } catch (err) {
      // Mantener cadena original si contiene secuencias no decodificables
    }
    if (clean.length > 34) {
      return "".concat(clean.slice(0, 32), "..");
    }
    return clean;
  };

  var API_URL$1 = 'https://zappingstream-api.vercel.app/channels';
  var verifiedVideoIds = new Set();
  var deletedVideoIds = new Set();
  var validatedDayKeys = new Set();
  var DAY_MS = 24 * 60 * 60 * 1000;
  var SCHEDULE_PAST_DAYS = 6;
  var SCHEDULE_FUTURE_DAYS = 7;
  var toDayKey = function toDayKey(date) {
    if (!date) return '';
    return "".concat(date.getFullYear(), "-").concat(date.getMonth() + 1, "-").concat(date.getDate());
  };
  var getEffectiveDateString = function getEffectiveDateString(video) {
    if (!video) return '';
    return video.ActualStartTime || video.ScheduledStartTime || video.AddedAt || '';
  };
  var sortActiveStreams = function sortActiveStreams(list) {
    return list.slice().sort(function (a, b) {
      if (a.IsPremiere && !b.IsPremiere) return 1;
      if (!a.IsPremiere && b.IsPremiere) return -1;
      var timeA = new Date(getEffectiveDateString(a) || 0).getTime();
      var timeB = new Date(getEffectiveDateString(b) || 0).getTime();
      return (isNaN(timeB) ? 0 : timeB) - (isNaN(timeA) ? 0 : timeA);
    });
  };
  var normalizeVideoMap = function normalizeVideoMap(videos) {
    var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    var _options$checkDateWin = options.checkDateWindow,
      checkDateWindow = _options$checkDateWin === void 0 ? false : _options$checkDateWin,
      _options$minTime = options.minTime,
      minTime = _options$minTime === void 0 ? 0 : _options$minTime,
      _options$maxTime = options.maxTime,
      maxTime = _options$maxTime === void 0 ? 0 : _options$maxTime,
      _options$requireSched = options.requireScheduled,
      requireScheduled = _options$requireSched === void 0 ? false : _options$requireSched;
    if (!videos || _typeof(videos) !== 'object') return {};
    var entries = Array.isArray(videos) ? videos.map(function (v, idx) {
      return [v && v.VideoId ? v.VideoId : String(idx), v];
    }) : Object.entries(videos);
    var clean = {};
    var seenIds = new Set();
    for (var i = 0; i < entries.length; i++) {
      var _entries$i = _slicedToArray(entries[i], 2),
        v = _entries$i[1];
      if (!v || _typeof(v) !== 'object') continue;
      if (v.ToBeCut === true || v.IsDeleted === true || v.Deleted === true) continue;
      var videoId = typeof v.VideoId === 'string' ? v.VideoId.trim() : '';
      if (!videoId || deletedVideoIds.has(videoId) || seenIds.has(videoId)) continue;
      if (requireScheduled && !v.ScheduledStartTime && !v.ActualStartTime) continue;
      var effectiveStart = getEffectiveDateString(v);
      if (checkDateWindow) {
        if (!effectiveStart) continue;
        var ts = new Date(effectiveStart).getTime();
        if (isNaN(ts) || ts < minTime || ts > maxTime) continue;
      }
      seenIds.add(videoId);
      clean[videoId] = _objectSpread2(_objectSpread2({}, v), {}, {
        VideoId: videoId,
        EffectiveStartTime: effectiveStart
      });
    }
    return clean;
  };
  var findLatestPreviewThumb = function findLatestPreviewThumb(channel) {
    var pickFrom = function pickFrom(collection) {
      if (!collection || _typeof(collection) !== 'object') return '';
      var list = Array.isArray(collection) ? collection : Object.values(collection);
      var bestThumb = '';
      var bestTime = -1;
      for (var i = 0; i < list.length; i++) {
        var item = list[i];
        if (!item || item.ToBeCut === true || !item.ThumbnailUrl) continue;
        var vid = typeof item.VideoId === 'string' ? item.VideoId.trim() : '';
        if (vid && deletedVideoIds.has(vid)) continue;
        var t = new Date(getEffectiveDateString(item) || 0).getTime();
        var safeT = isNaN(t) ? 0 : t;
        if (safeT >= bestTime) {
          bestTime = safeT;
          bestThumb = item.ThumbnailUrl;
        }
      }
      return bestThumb;
    };
    return pickFrom(channel.Past) || pickFrom(channel.Upcoming) || '';
  };
  var buildCleanChannel = function buildCleanChannel(rawChannel, minTime, maxTime) {
    var actives = normalizeVideoMap(rawChannel.Actives, {
      checkDateWindow: false
    });
    var upcoming = normalizeVideoMap(rawChannel.Upcoming, {
      checkDateWindow: true,
      minTime: minTime,
      maxTime: maxTime,
      requireScheduled: true
    });
    var past = normalizeVideoMap(rawChannel.Past, {
      checkDateWindow: true,
      minTime: minTime,
      maxTime: maxTime
    });
    var activeList = sortActiveStreams(Object.values(actives));
    return _objectSpread2(_objectSpread2({}, rawChannel), {}, {
      LatestPreviewThumb: rawChannel.LatestPreviewThumb || findLatestPreviewThumb(rawChannel),
      Actives: actives,
      Upcoming: upcoming,
      Past: past,
      ActiveList: activeList
    });
  };
  var probeSingleVideo = function probeSingleVideo(videoId) {
    var timeoutMs = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 2000;
    if (!videoId) return Promise.resolve(false);
    if (deletedVideoIds.has(videoId)) return Promise.resolve(false);
    if (verifiedVideoIds.has(videoId)) return Promise.resolve(true);
    return new Promise(function (resolve) {
      if (typeof Image === 'undefined') {
        verifiedVideoIds.add(videoId);
        resolve(true);
        return;
      }
      var img = new Image();
      var settled = false;
      var finish = function finish(isValid) {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        img.onload = null;
        img.onerror = null;
        img.src = '';
        if (isValid) {
          verifiedVideoIds.add(videoId);
        } else {
          deletedVideoIds.add(videoId);
        }
        resolve(isValid);
      };
      var timer = setTimeout(function () {
        finish(true);
      }, timeoutMs);
      img.onload = function () {
        if (img.naturalWidth > 0 && img.naturalWidth <= 120 && img.naturalHeight <= 90) {
          finish(false);
        } else {
          finish(true);
        }
      };
      img.onerror = function () {
        finish(false);
      };
      img.src = "https://i.ytimg.com/vi/".concat(encodeURIComponent(videoId), "/mqdefault.jpg");
    });
  };
  var probeVideoBatch = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(videoIds) {
      var concurrency,
        timeoutMs,
        pending,
        cursor,
        newlyDeleted,
        worker,
        workersCount,
        workers,
        i,
        _args2 = arguments;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            concurrency = _args2.length > 1 && _args2[1] !== undefined ? _args2[1] : 12;
            timeoutMs = _args2.length > 2 && _args2[2] !== undefined ? _args2[2] : 2000;
            pending = videoIds.filter(function (id) {
              return id && !verifiedVideoIds.has(id) && !deletedVideoIds.has(id);
            });
            if (!(pending.length === 0)) {
              _context2.n = 1;
              break;
            }
            return _context2.a(2, 0);
          case 1:
            cursor = 0;
            newlyDeleted = 0;
            worker = /*#__PURE__*/function () {
              var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
                var idx, id, ok;
                return _regenerator().w(function (_context) {
                  while (1) switch (_context.n) {
                    case 0:
                      if (!(cursor < pending.length)) {
                        _context.n = 2;
                        break;
                      }
                      idx = cursor++;
                      id = pending[idx];
                      _context.n = 1;
                      return probeSingleVideo(id, timeoutMs);
                    case 1:
                      ok = _context.v;
                      if (!ok) newlyDeleted++;
                      _context.n = 0;
                      break;
                    case 2:
                      return _context.a(2);
                  }
                }, _callee);
              }));
              return function worker() {
                return _ref2.apply(this, arguments);
              };
            }();
            workersCount = Math.min(concurrency, pending.length);
            workers = [];
            for (i = 0; i < workersCount; i++) {
              workers.push(worker());
            }
            _context2.n = 2;
            return Promise.all(workers);
          case 2:
            return _context2.a(2, newlyDeleted);
        }
      }, _callee2);
    }));
    return function probeVideoBatch(_x) {
      return _ref.apply(this, arguments);
    };
  }();
  var purgeDeletedFromChannels = function purgeDeletedFromChannels(channels) {
    if (!Array.isArray(channels) || deletedVideoIds.size === 0) return channels;
    var filterRecord = function filterRecord(record) {
      if (!record) return {};
      var out = {};
      var keys = Object.keys(record);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        var v = record[k];
        if (v && v.VideoId && !deletedVideoIds.has(v.VideoId)) {
          out[k] = v;
        }
      }
      return out;
    };
    return channels.map(function (ch) {
      var actives = filterRecord(ch.Actives);
      var upcoming = filterRecord(ch.Upcoming);
      var past = filterRecord(ch.Past);
      return _objectSpread2(_objectSpread2({}, ch), {}, {
        Actives: actives,
        Upcoming: upcoming,
        Past: past,
        ActiveList: sortActiveStreams(Object.values(actives))
      });
    });
  };
  var collectVideoIdsForDate = function collectVideoIdsForDate(channels, targetDate) {
    var includeAllActives = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
    var ids = new Set();
    if (!Array.isArray(channels)) return [];
    for (var i = 0; i < channels.length; i++) {
      var ch = channels[i];
      var buckets = [ch.Actives, ch.Upcoming, ch.Past];
      if (includeAllActives && ch.Actives) {
        Object.values(ch.Actives).forEach(function (v) {
          if (v && v.VideoId) ids.add(v.VideoId);
        });
      }
      if (targetDate) {
        buckets.forEach(function (bucket) {
          if (!bucket) return;
          Object.values(bucket).forEach(function (v) {
            if (!v || !v.VideoId) return;
            var dateStr = v.EffectiveStartTime || getEffectiveDateString(v);
            if (!dateStr) return;
            var d = new Date(dateStr);
            if (!isNaN(d.getTime()) && isSameLocalDay(d, targetDate)) {
              ids.add(v.VideoId);
            }
          });
        });
      }
    }
    return Array.from(ids);
  };
  var ensureDateChannelsValidated = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(channels, targetDate) {
      var dayKey, ids, unverified, removedCount;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            if (!(!Array.isArray(channels) || channels.length === 0 || !targetDate)) {
              _context3.n = 1;
              break;
            }
            return _context3.a(2, {
              channels: channels,
              removedCount: 0
            });
          case 1:
            dayKey = toDayKey(targetDate);
            ids = collectVideoIdsForDate(channels, targetDate, false);
            unverified = ids.filter(function (id) {
              return !verifiedVideoIds.has(id) && !deletedVideoIds.has(id);
            });
            if (!(unverified.length === 0)) {
              _context3.n = 2;
              break;
            }
            validatedDayKeys.add(dayKey);
            return _context3.a(2, {
              channels: purgeDeletedFromChannels(channels),
              removedCount: 0
            });
          case 2:
            _context3.n = 3;
            return probeVideoBatch(unverified, 14, 1800);
          case 3:
            removedCount = _context3.v;
            validatedDayKeys.add(dayKey);
            return _context3.a(2, {
              channels: purgeDeletedFromChannels(channels),
              removedCount: removedCount
            });
        }
      }, _callee3);
    }));
    return function ensureDateChannelsValidated(_x2, _x3) {
      return _ref3.apply(this, arguments);
    };
  }();
  var isDatePrevalidated = function isDatePrevalidated(targetDate) {
    if (!targetDate) return true;
    return validatedDayKeys.has(toDayKey(targetDate));
  };

  /**
   * Espera a que la pantalla inicial termine de descargar sus logos y miniaturas visibles
   * y recién después pre-valida suavemente la programación de Hoy sin competir por red ni CPU.
   * Los demás días se validan bajo demanda justo antes de renderizarse en ScheduleGrid.
   */
  var prevalidateAllScheduleChannels = /*#__PURE__*/function () {
    var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(channels, onUpdated) {
      var today, todayKey, todayIds, totalRemoved, chunkSize, i, slice, removed;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            if (!(!Array.isArray(channels) || channels.length === 0)) {
              _context4.n = 1;
              break;
            }
            return _context4.a(2);
          case 1:
            _context4.n = 2;
            return new Promise(function (r) {
              return setTimeout(r, 4000);
            });
          case 2:
            today = new Date();
            today.setHours(0, 0, 0, 0);
            todayKey = toDayKey(today);
            if (!validatedDayKeys.has(todayKey)) {
              _context4.n = 3;
              break;
            }
            return _context4.a(2);
          case 3:
            todayIds = collectVideoIdsForDate(channels, today, false).filter(function (id) {
              return !verifiedVideoIds.has(id) && !deletedVideoIds.has(id);
            });
            totalRemoved = 0;
            chunkSize = 8;
            i = 0;
          case 4:
            if (!(i < todayIds.length)) {
              _context4.n = 7;
              break;
            }
            slice = todayIds.slice(i, i + chunkSize);
            _context4.n = 5;
            return probeVideoBatch(slice, 6, 2000);
          case 5:
            removed = _context4.v;
            totalRemoved += removed;
            _context4.n = 6;
            return new Promise(function (r) {
              return setTimeout(r, 180);
            });
          case 6:
            i += chunkSize;
            _context4.n = 4;
            break;
          case 7:
            validatedDayKeys.add(todayKey);
            if (totalRemoved > 0 && typeof onUpdated === 'function') {
              onUpdated(purgeDeletedFromChannels(channels));
            }
          case 8:
            return _context4.a(2);
        }
      }, _callee4);
    }));
    return function prevalidateAllScheduleChannels(_x4, _x5) {
      return _ref4.apply(this, arguments);
    };
  }();
  var getChannels = /*#__PURE__*/function () {
    var _ref5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
      var options,
        _options$forceRefresh,
        forceRefresh,
        freshUrl,
        response,
        data,
        today,
        minTime,
        maxTime,
        sanitized,
        activeIds,
        _args5 = arguments,
        _t;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.p = _context5.n) {
          case 0:
            options = _args5.length > 0 && _args5[0] !== undefined ? _args5[0] : {};
            _options$forceRefresh = options.forceRefresh, forceRefresh = _options$forceRefresh === void 0 ? false : _options$forceRefresh;
            if (forceRefresh) {
              verifiedVideoIds.clear();
              validatedDayKeys.clear();
              bumpImageCacheVersion();
            }
            _context5.p = 1;
            freshUrl = "".concat(API_URL$1, "?_t=").concat(Date.now());
            _context5.n = 2;
            return fetch(freshUrl);
          case 2:
            response = _context5.v;
            if (response.ok) {
              _context5.n = 3;
              break;
            }
            throw new Error("Error HTTP: ".concat(response.status, " - ").concat(response.statusText));
          case 3:
            _context5.n = 4;
            return response.json();
          case 4:
            data = _context5.v;
            if (Array.isArray(data)) {
              _context5.n = 5;
              break;
            }
            return _context5.a(2, []);
          case 5:
            today = new Date();
            today.setHours(0, 0, 0, 0);
            minTime = today.getTime() - SCHEDULE_PAST_DAYS * DAY_MS;
            maxTime = today.getTime() + (SCHEDULE_FUTURE_DAYS + 1) * DAY_MS - 1; // 1. Limpieza sincrónica de ToBeCut, IDs vacíos, duplicados y ventana de fechas
            sanitized = data.filter(function (ch) {
              return ch && ch.ChannelName;
            }).map(function (ch) {
              return buildCleanChannel(ch, minTime, maxTime);
            }); // 2. Validar únicamente las señales activas (pocas y rápidas) al inicio para no frenar el arranque en TV
            activeIds = collectVideoIdsForDate(sanitized, null, true);
            _context5.n = 6;
            return probeVideoBatch(activeIds, 16, 1800);
          case 6:
            return _context5.a(2, purgeDeletedFromChannels(sanitized));
          case 7:
            _context5.p = 7;
            _t = _context5.v;
            console.error('Error al obtener los canales:', _t);
            throw _t;
          case 8:
            return _context5.a(2);
        }
      }, _callee5, null, [[1, 7]]);
    }));
    return function getChannels() {
      return _ref5.apply(this, arguments);
    };
  }();

  /**
   * Gestor singleton de vista previa de video (10 segundos) para Smart TV:
   * - Espera que el usuario deje quieto el control remoto (~1.4s) para no afectar la fluidez al navegar.
   * - Calcula dimensiones exactas en píxeles tipo object-fit: cover (16:9 real) para que YouTube
   *   jamás achique el video ni agregue barras negras laterales sin importar la proporción de la ventana.
   * - Permanece invisible (opacity: 0) hasta que YouTube reproduce cuadros reales, y a los 10s
   *   se desvanece y destruye por completo volviendo a mostrar la foto.
   */

  var delayTimer = null;
  var stopTimer = null;
  var fallbackShowTimer = null;
  var fadeOutTimer = null;
  var wrapperEl = null;
  var iframeEl = null;
  var msgListener = null;
  var resizeListener = null;
  var activeSeq = 0;
  var PREVIEW_DURATION_MS = 10000;
  var sendIframeCmd = function sendIframeCmd(func) {
    var args = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : [];
    if (iframeEl && iframeEl.contentWindow) {
      try {
        iframeEl.contentWindow.postMessage(JSON.stringify({
          event: 'command',
          func: func,
          args: args
        }), '*');
      } catch (err) {
        // Ignorar errores de ventana cerrada
      }
    }
  };
  var applyCoverSizing = function applyCoverSizing(wrapper, iframe, cinematicFade) {
    if (!wrapper || !iframe) return;
    var bounds = wrapper.getBoundingClientRect();
    var boxW = bounds.width || 640;
    var boxH = bounds.height || 360;

    // Matemática exacta object-fit: cover para 16:9 (evita barras negras internas de YouTube)
    var targetW = boxW;
    var targetH = boxW * 9 / 16;
    if (targetH < boxH) {
      targetH = boxH;
      targetW = boxH * 16 / 9;
    }

    // Ligero overscan (8%) para recortar título/bordes internos del embed de YouTube
    var overscan = cinematicFade ? 1.06 : 1.12;
    var finalW = Math.ceil(targetW * overscan);
    var finalH = Math.ceil(targetH * overscan);
    var leftPx = Math.round((boxW - finalW) / 2);
    var verticalBias = cinematicFade ? 0.42 : 0.5;
    var topPx = Math.round((boxH - finalH) * verticalBias);
    iframe.style.width = "".concat(finalW, "px");
    iframe.style.height = "".concat(finalH, "px");
    iframe.style.left = "".concat(leftPx, "px");
    iframe.style.top = "".concat(topPx, "px");
  };
  var cleanupDomOnly = function cleanupDomOnly() {
    if (msgListener) {
      window.removeEventListener('message', msgListener);
      msgListener = null;
    }
    if (resizeListener) {
      window.removeEventListener('resize', resizeListener);
      resizeListener = null;
    }
    if (iframeEl) {
      sendIframeCmd('stopVideo', []);
      iframeEl.src = 'about:blank';
      iframeEl = null;
    }
    if (wrapperEl) {
      if (wrapperEl.parentNode) {
        wrapperEl.parentNode.removeChild(wrapperEl);
      }
      wrapperEl = null;
    }
  };
  var stopVideoPreview = function stopVideoPreview() {
    activeSeq++;
    if (delayTimer) {
      clearTimeout(delayTimer);
      delayTimer = null;
    }
    if (stopTimer) {
      clearTimeout(stopTimer);
      stopTimer = null;
    }
    if (fallbackShowTimer) {
      clearTimeout(fallbackShowTimer);
      fallbackShowTimer = null;
    }
    if (fadeOutTimer) {
      clearTimeout(fadeOutTimer);
      fadeOutTimer = null;
    }
    cleanupDomOnly();
  };
  var scheduleVideoPreview = function scheduleVideoPreview(opts) {
    stopVideoPreview();
    if (!opts || !opts.videoId || !opts.rect) return;
    var videoId = opts.videoId,
      rect = opts.rect,
      _opts$cinematicFade = opts.cinematicFade,
      cinematicFade = _opts$cinematicFade === void 0 ? false : _opts$cinematicFade,
      _opts$delayMs = opts.delayMs,
      delayMs = _opts$delayMs === void 0 ? 1400 : _opts$delayMs;
    var seq = activeSeq;
    delayTimer = setTimeout(function () {
      delayTimer = null;
      if (seq !== activeSeq) return;
      mountPreviewIframe(videoId, rect, cinematicFade, seq);
    }, delayMs);
  };
  var mountPreviewIframe = function mountPreviewIframe(videoId, rect, cinematicFade, seq) {
    var x = rect.x,
      y = rect.y,
      w = rect.w,
      h = rect.h;
    var wrapper = document.createElement('div');
    wrapper.className = 'tv-video-preview-wrap';
    wrapper.style.position = 'absolute';
    wrapper.style.left = "".concat(x / 1920 * 100, "%");
    wrapper.style.top = "".concat(y / 1080 * 100, "%");
    wrapper.style.width = "".concat(w / 1920 * 100, "%");
    wrapper.style.height = "".concat(h / 1080 * 100, "%");
    wrapper.style.zIndex = '2';
    wrapper.style.overflow = 'hidden';
    wrapper.style.pointerEvents = 'none';
    wrapper.style.backgroundColor = '#141414';
    wrapper.style.opacity = '0';
    wrapper.style.transition = 'opacity 0.35s ease';
    var isRemoteHttps = window.location && window.location.protocol === 'https:' && window.location.hostname !== 'localhost';
    var originParam = isRemoteHttps ? "&origin=".concat(encodeURIComponent(window.location.origin)) : '';
    var iframe = document.createElement('iframe');
    iframe.src = "https://www.youtube-nocookie.com/embed/".concat(encodeURIComponent(videoId), "?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0&playsinline=1&disablekb=1&fs=0&iv_load_policy=3&cc_load_policy=0&enablejsapi=1").concat(originParam);
    iframe.frameBorder = '0';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allow = 'autoplay; encrypted-media';
    iframe.tabIndex = -1;
    iframe.style.position = 'absolute';
    iframe.style.border = 'none';
    iframe.style.pointerEvents = 'none';
    wrapper.appendChild(iframe);
    if (cinematicFade) {
      var scrim = document.createElement('div');
      scrim.style.position = 'absolute';
      scrim.style.top = '0';
      scrim.style.left = '0';
      scrim.style.width = '100%';
      scrim.style.height = '100%';
      scrim.style.pointerEvents = 'none';
      scrim.style.background = ['linear-gradient(to right, #141414 0%, #141414 3%, rgba(20,20,20,0.78) 16%, rgba(20,20,20,0) 40%)', 'linear-gradient(to top, #141414 0%, rgba(20,20,20,0) 28%)', 'linear-gradient(to bottom, rgba(20,20,20,0.8) 0%, rgba(20,20,20,0) 18%)', 'linear-gradient(to left, rgba(20,20,20,0.7) 0%, rgba(20,20,20,0) 12%)'].join(', ');
      wrapper.appendChild(scrim);
    }
    var revealed = false;
    var revealAndStart10sCountdown = function revealAndStart10sCountdown() {
      if (revealed || seq !== activeSeq || !wrapperEl) return;
      revealed = true;
      if (fallbackShowTimer) {
        clearTimeout(fallbackShowTimer);
        fallbackShowTimer = null;
      }
      applyCoverSizing(wrapperEl, iframeEl, cinematicFade);
      sendIframeCmd('setOption', ['captions', 'track', {}]);
      sendIframeCmd('setOption', ['cc', 'track', {}]);
      sendIframeCmd('unloadModule', ['captions']);
      sendIframeCmd('unloadModule', ['cc']);
      wrapperEl.style.opacity = '1';
      stopTimer = setTimeout(function () {
        stopTimer = null;
        if (seq !== activeSeq || !wrapperEl) return;
        wrapperEl.style.opacity = '0';
        fadeOutTimer = setTimeout(function () {
          fadeOutTimer = null;
          if (seq === activeSeq) {
            cleanupDomOnly();
          }
        }, 360);
      }, PREVIEW_DURATION_MS);
    };
    msgListener = function msgListener(event) {
      if (seq !== activeSeq) return;
      try {
        var data = JSON.parse(event.data);
        if (data.event === 'infoDelivery' && data.info && data.info.playerState === 1) {
          revealAndStart10sCountdown();
        }
      } catch (err) {
        // Ignorar mensajes ajenos
      }
    };
    window.addEventListener('message', msgListener);
    resizeListener = function resizeListener() {
      applyCoverSizing(wrapperEl, iframeEl, cinematicFade);
    };
    window.addEventListener('resize', resizeListener);
    iframe.onload = function () {
      if (seq !== activeSeq || !iframeEl || !iframeEl.contentWindow) return;
      try {
        iframeEl.contentWindow.postMessage(JSON.stringify({
          event: 'listening'
        }), '*');
      } catch (err) {
        // Ignorar
      }
      fallbackShowTimer = setTimeout(function () {
        revealAndStart10sCountdown();
      }, 1500);
    };
    wrapperEl = wrapper;
    iframeEl = iframe;
    document.body.appendChild(wrapper);
    applyCoverSizing(wrapper, iframe, cinematicFade);
  };

  var API_URL = 'https://zappingstream-api.vercel.app/provinces';
  var getProvinces = /*#__PURE__*/function () {
    var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var response, data, cityProvinceMap, provinces, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            _context.p = 0;
            _context.n = 1;
            return fetch(API_URL);
          case 1:
            response = _context.v;
            if (response.ok) {
              _context.n = 2;
              break;
            }
            throw new Error("Error HTTP: ".concat(response.status, " - ").concat(response.statusText));
          case 2:
            _context.n = 3;
            return response.json();
          case 3:
            data = _context.v;
            cityProvinceMap = {};
            provinces = [];
            data.forEach(function (prov) {
              provinces.push(prov.name);
              prov.cities.forEach(function (city) {
                cityProvinceMap[city] = prov.name;
              });
            });
            return _context.a(2, {
              cityProvinceMap: cityProvinceMap,
              provinces: provinces.sort()
            });
          case 4:
            _context.p = 4;
            _t = _context.v;
            console.error('Error al obtener las provincias:', _t);
            throw _t;
          case 5:
            return _context.a(2);
        }
      }, _callee, null, [[0, 4]]);
    }));
    return function getProvinces() {
      return _ref.apply(this, arguments);
    };
  }();

  // ============================================
  // Paleta de Colores Smart TV (Estilo Netflix)
  // ============================================
  var COLORS = {
    TRANSPARENT: 0x00000000,
    // Fondos cinematográficos de alto contraste para TV
    BG_BLACK: 0xff0a0a0c,
    BG_CANVAS: 0xff141414,
    // Fondo principal Netflix (#141414)
    BG_DARK: 0xff18181c,
    // Superficie de tarjetas
    BG_CARD: 0xff1c1c22,
    // Tarjeta en reposo
    BG_PANEL: 0xff26262e,
    // Píldoras y botones secundarios
    BG_ELEVATED: 0xff32323d,
    // Superficie elevada

    // Textos calibrados para lectura a 3 metros (10-foot UI)
    TEXT_WHITE: 0xffffffff,
    TEXT_LIGHT: 0xffe5e5e5,
    // Títulos de filas estilo Netflix
    TEXT_GRAY: 0xffa3a3a3,
    // Subtítulos y metadatos
    TEXT_MUTED: 0xff737373,
    // Acentos Netflix + Identidad Zapping
    NETFLIX_RED: 0xffe50914,
    // Rojo principal Netflix / En Vivo
    NETFLIX_RED_DARK: 0xffb20710,
    FOCUS_WHITE: 0xffffffff,
    // Anillo y foco principal de alto contraste en TV
    ACCENT_BLUE: 0xff38b6ff,
    // Acento secundario de marca

    // Badges de estado
    LIVE_BADGE: 0xffe50914,
    PREMIERE_BADGE: 0xff2563eb,
    // Bordes y divisores
    BORDER_LIGHT: 0xff3f3f46,
    BORDER_DARK: 0xff27272a,
    BORDER_DISABLED: 0xff52525b
  };

  // ============================================
  // Escala tipográfica 10-foot UI (1920x1080)
  // ============================================
  var TYPOGRAPHY = {
    FONT_FAMILY: ['Regular', 'Roboto', 'Arial', 'sans-serif'],
    FONT_SIZE_XS: 16,
    FONT_SIZE_SMALL: 19,
    FONT_SIZE_NORMAL: 22,
    FONT_SIZE_LARGE: 26,
    FONT_SIZE_XLARGE: 36,
    FONT_SIZE_HERO: 46
  };

  // ============================================
  // Radios de bordes
  // ============================================
  var BORDER_RADIUS = {
    SMALL: 4,
    MEDIUM: 6,
    LARGE: 10,
    PILL: 26,
    CIRCLE: 50
  };

  // ============================================
  // Espaciado TV (incluye margen seguro / overscan)
  // ============================================
  var SPACING = {
    SAFE_X: 64,
    SAFE_Y: 40,
    GAP_SMALL: 8,
    GAP_MEDIUM: 16,
    GAP_LARGE: 24,
    GAP_XLARGE: 32,
    PADDING_SMALL: 8,
    PADDING_MEDIUM: 14,
    PADDING_LARGE: 24
  };

  // ============================================
  // Tamaños de componentes
  // ============================================
  var COMPONENT_SIZE = {
    BUTTON_HEIGHT: 52,
    BUTTON_HEIGHT_SMALL: 38,
    CARD_WIDTH: 340,
    CARD_HEIGHT: 248,
    LOGO_SMALL: 36,
    LOGO_MEDIUM: 68,
    ARROW_SIZE: 44
  };

  var NavPill = /*#__PURE__*/function (_Lightning$Component) {
    function NavPill() {
      _classCallCheck(this, NavPill);
      return _callSuper(this, NavPill, arguments);
    }
    _inherits(NavPill, _Lightning$Component);
    return _createClass(NavPill, [{
      key: "_init",
      value: function _init() {
        this._syncGeometry();
        this._updateAppearance();
      }
    }, {
      key: "_syncGeometry",
      value: function _syncGeometry() {
        var width = this.w || 160;
        this.tag('Label').patch({
          x: width / 2,
          y: 26,
          text: {
            wordWrapWidth: width > 24 ? width - 24 : width
          }
        });
        this.tag('ActiveBar').patch({
          x: Math.round(width * 0.18),
          w: Math.round(width * 0.64)
        });
      }
    }, {
      key: "label",
      set: function set(v) {
        this.tag('Label').text.text = v;
      }
    }, {
      key: "variant",
      set: function set(v) {
        this._variant = v; // 'tab' | 'filter' | 'action'
        this._updateAppearance();
      }
    }, {
      key: "isActive",
      set: function set(v) {
        this._isActiveFlag = Boolean(v);
        this._updateAppearance();
      }
    }, {
      key: "_updateAppearance",
      value: function _updateAppearance() {
        var focused = this.hasFocus();
        var isTab = this._variant === 'tab';
        if (focused) {
          this.patch({
            color: COLORS.FOCUS_WHITE,
            Label: {
              text: {
                textColor: COLORS.BG_BLACK,
                fontStyle: 'bold'
              }
            },
            ActiveBar: {
              alpha: this._isActiveFlag && isTab ? 1 : 0
            }
          });
          return;
        }
        if (isTab) {
          this.patch({
            color: COLORS.TRANSPARENT,
            Label: {
              text: {
                textColor: this._isActiveFlag ? COLORS.TEXT_WHITE : COLORS.TEXT_GRAY,
                fontStyle: this._isActiveFlag ? 'bold' : 'normal'
              }
            },
            ActiveBar: {
              alpha: this._isActiveFlag ? 1 : 0
            }
          });
          return;
        }

        // Filtros y acciones rápidas
        this.patch({
          color: this._isActiveFlag ? 0xff2c1215 : COLORS.BG_PANEL,
          Label: {
            text: {
              textColor: this._isActiveFlag ? COLORS.TEXT_WHITE : COLORS.TEXT_LIGHT,
              fontStyle: this._isActiveFlag ? 'bold' : 'normal'
            }
          },
          ActiveBar: {
            alpha: this._isActiveFlag ? 1 : 0
          }
        });
      }
    }, {
      key: "_focus",
      value: function _focus() {
        this._updateAppearance();
      }
    }, {
      key: "_unfocus",
      value: function _unfocus() {
        this._updateAppearance();
      }
    }, {
      key: "_handleEnter",
      value: function _handleEnter() {
        this.fireAncestors('$onHeaderAction', this.ref);
        return true;
      }
    }], [{
      key: "_template",
      value: function _template() {
        return {
          h: 50,
          rect: true,
          color: COLORS.TRANSPARENT,
          shader: {
            type: Lightning$1.shaders.RoundedRectangle,
            radius: BORDER_RADIUS.MEDIUM
          },
          Label: {
            mount: 0.5,
            text: {
              text: '',
              fontSize: TYPOGRAPHY.FONT_SIZE_NORMAL,
              fontFace: TYPOGRAPHY.FONT_FAMILY,
              textColor: COLORS.TEXT_LIGHT,
              maxLines: 1,
              textOverflow: 'ellipsis'
            }
          },
          ActiveBar: {
            alpha: 0,
            rect: true,
            h: 4,
            y: 46,
            color: COLORS.NETFLIX_RED
          }
        };
      }
    }]);
  }(Lightning$1.Component);
  var AppHeader = /*#__PURE__*/function (_Lightning$Component2) {
    function AppHeader() {
      _classCallCheck(this, AppHeader);
      return _callSuper(this, AppHeader, arguments);
    }
    _inherits(AppHeader, _Lightning$Component2);
    return _createClass(AppHeader, [{
      key: "_construct",
      value: function _construct() {
        this._index = 0;
        this._controls = ['ModeCards', 'ModeGrid', 'Search', 'Province', 'City', 'Refresh', 'Info'];
        this._hasCities = true;
        this._isRefreshing = false;
      }
    }, {
      key: "config",
      set: function set(data) {
        var searchText = data.searchText,
          viewMode = data.viewMode,
          selectedProvince = data.selectedProvince,
          selectedCity = data.selectedCity,
          cities = data.cities,
          isRefreshing = data.isRefreshing,
          callbacks = data.callbacks;
        this._callbacks = callbacks || {};
        this._isRefreshing = Boolean(isRefreshing);
        this.tag('Controls.ModeCards').label = 'Inicio';
        this.tag('Controls.ModeCards').isActive = viewMode === 'cards';
        this.tag('Controls.ModeGrid').label = 'Transmisiones';
        this.tag('Controls.ModeGrid').isActive = viewMode === 'grid';
        this.tag('Controls.Search').label = searchText ? "\uD83D\uDD0D \"".concat(searchText, "\"") : '🔍 Buscar';
        this.tag('Controls.Search').isActive = Boolean(searchText);
        this.tag('Controls.Province').label = selectedProvince ? "\uD83D\uDCCD ".concat(selectedProvince) : 'Provincia: Todas';
        this.tag('Controls.Province').isActive = Boolean(selectedProvince);
        this.tag('Controls.City').label = selectedCity ? "\uD83D\uDCCD ".concat(selectedCity) : 'Ciudad: Todas';
        this.tag('Controls.City').isActive = Boolean(selectedCity);
        this._hasCities = Boolean(cities && cities.length > 0);
        this.tag('Controls.City').alpha = this._hasCities ? 1 : 0.4;
        this.tag('Controls.Refresh').label = this._isRefreshing ? '↻ Cargando...' : '↻ Actualizar';
        this.tag('Controls.Refresh').alpha = this._isRefreshing ? 0.55 : 1;
        this.tag('Controls.Info').label = 'ℹ Info';
      }
    }, {
      key: "_handleLeft",
      value: function _handleLeft() {
        if (this._index > 0) {
          this._index--;
          if (this._controls[this._index] === 'City' && !this._hasCities && this._index > 0) {
            this._index--;
          }
          this._refocus();
          return true;
        }
        return false;
      }
    }, {
      key: "_handleRight",
      value: function _handleRight() {
        if (this._index < this._controls.length - 1) {
          this._index++;
          if (this._controls[this._index] === 'City' && !this._hasCities && this._index < this._controls.length - 1) {
            this._index++;
          }
          this._refocus();
          return true;
        }
        return false;
      }
    }, {
      key: "_getFocused",
      value: function _getFocused() {
        var controlRef = this._controls[this._index];
        return this.tag("Controls.".concat(controlRef));
      }
    }, {
      key: "$onHeaderAction",
      value: function $onHeaderAction(ref) {
        if (!this._callbacks) return;
        switch (ref) {
          case 'ModeCards':
            if (this._callbacks.onViewModeChange) this._callbacks.onViewModeChange('cards');
            break;
          case 'ModeGrid':
            if (this._callbacks.onViewModeChange) this._callbacks.onViewModeChange('grid');
            break;
          case 'Search':
            if (this._callbacks.onSearchClick) this._callbacks.onSearchClick();
            break;
          case 'Province':
            if (this._callbacks.onProvinceClick) this._callbacks.onProvinceClick();
            break;
          case 'City':
            if (this._hasCities && this._callbacks.onCityClick) this._callbacks.onCityClick();
            break;
          case 'Refresh':
            if (!this._isRefreshing && this._callbacks.onRefresh) this._callbacks.onRefresh();
            break;
          case 'Info':
            if (this._callbacks.onShowInfo) this._callbacks.onShowInfo();
            break;
        }
      }
    }], [{
      key: "_template",
      value: function _template() {
        return {
          w: 1920,
          h: 96,
          Backdrop: {
            w: 1920,
            h: 96,
            rect: true,
            color: 0xf20e0e12
          },
          BottomHairline: {
            y: 95,
            w: 1920,
            h: 1,
            rect: true,
            color: 0x22ffffff
          },
          Logo: {
            x: 60,
            y: 9,
            w: 149,
            h: 78,
            src: window.location && window.location.protocol.indexOf('http') === 0 ? "".concat(Utils.asset('images/logo.png'), "?v=2") : Utils.asset('images/logo.png')
          },
          Controls: {
            x: 0,
            y: 23,
            ModeCards: {
              type: NavPill,
              ref: 'ModeCards',
              x: 226,
              w: 128,
              variant: 'tab'
            },
            ModeGrid: {
              type: NavPill,
              ref: 'ModeGrid',
              x: 364,
              w: 210,
              variant: 'tab'
            },
            Sep1: {
              x: 590,
              y: 11,
              w: 1,
              h: 28,
              rect: true,
              color: 0x33ffffff
            },
            Search: {
              type: NavPill,
              ref: 'Search',
              x: 608,
              w: 256,
              variant: 'filter'
            },
            Province: {
              type: NavPill,
              ref: 'Province',
              x: 878,
              w: 266,
              variant: 'filter'
            },
            City: {
              type: NavPill,
              ref: 'City',
              x: 1158,
              w: 252,
              variant: 'filter'
            },
            Refresh: {
              type: NavPill,
              ref: 'Refresh',
              x: 1506,
              w: 190,
              variant: 'action'
            },
            Info: {
              type: NavPill,
              ref: 'Info',
              x: 1710,
              w: 146,
              variant: 'action'
            }
          }
        };
      }
    }]);
  }(Lightning$1.Component);

  var AppFooter = /*#__PURE__*/function (_Lightning$Component) {
    function AppFooter() {
      _classCallCheck(this, AppFooter);
      return _callSuper(this, AppFooter, arguments);
    }
    _inherits(AppFooter, _Lightning$Component);
    return _createClass(AppFooter, [{
      key: "config",
      set: function set(data) {
        if (!data) return;
        var viewMode = data.viewMode,
          _data$liveCount = data.liveCount,
          liveCount = _data$liveCount === void 0 ? 0 : _data$liveCount,
          _data$totalCount = data.totalCount,
          totalCount = _data$totalCount === void 0 ? 0 : _data$totalCount,
          _data$isRefreshing = data.isRefreshing,
          isRefreshing = _data$isRefreshing === void 0 ? false : _data$isRefreshing;
        if (viewMode === 'grid') {
          this.tag('Hints').text.text = 'OK  Ver transmisión / Info canal     •     ◀ ▶  Cambiar horario o día     •     ▲ ▼  Cambiar canal     •     ↩ ATRÁS  Menú';
        } else {
          this.tag('Hints').text.text = 'OK  Ver transmisión     •     ◀ ▶ ▲ ▼  Explorar catálogo     •     ↩ ATRÁS  Menú superior';
        }
        if (isRefreshing) {
          this.tag('Stats').text.text = 'Actualizando programación...';
        } else if (totalCount > 0) {
          this.tag('Stats').text.text = "".concat(liveCount, " en vivo  \u2022  ").concat(totalCount, " canales");
        } else {
          this.tag('Stats').text.text = '';
        }
      }
    }], [{
      key: "_template",
      value: function _template() {
        return {
          w: 1920,
          h: 48,
          rect: true,
          color: 0xeb0b0b0e,
          TopLine: {
            w: 1920,
            h: 1,
            rect: true,
            color: 0x1fffffff
          },
          Hints: {
            x: 64,
            y: 25,
            mountY: 0.5,
            text: {
              text: 'OK  Seleccionar     •     ◀ ▶ ▲ ▼  Navegar     •     ↩ ATRÁS  Menú superior',
              fontSize: 18,
              fontFace: TYPOGRAPHY.FONT_FAMILY,
              textColor: COLORS.TEXT_GRAY
            }
          },
          Stats: {
            x: 1856,
            y: 25,
            mountX: 1,
            mountY: 0.5,
            text: {
              text: '',
              fontSize: 18,
              fontFace: TYPOGRAPHY.FONT_FAMILY,
              textColor: COLORS.TEXT_MUTED
            }
          }
        };
      }
    }]);
  }(Lightning$1.Component);

  var HeroBanner = /*#__PURE__*/function (_Lightning$Component) {
    function HeroBanner() {
      _classCallCheck(this, HeroBanner);
      return _callSuper(this, HeroBanner, arguments);
    }
    _inherits(HeroBanner, _Lightning$Component);
    return _createClass(HeroBanner, [{
      key: "_init",
      value: function _init() {
        var _this = this;
        this._backdropTimer = null;
        this._currentBackdropSrc = '';
        this.tag('ArtworkWrap.Backdrop').on('txLoaded', function () {
          _this.tag('ArtworkWrap.Backdrop').alpha = 0.88;
        });
        this.tag('ArtworkWrap.Backdrop').on('txError', function () {
          _this.tag('ArtworkWrap.Backdrop').alpha = 0;
        });
        this.tag('Info.Avatar').on('txLoaded', function () {
          _this.tag('Info.Avatar').alpha = 1;
        });
        this.tag('Info.Avatar').on('txError', function () {
          _this.tag('Info.Avatar').alpha = 0;
        });
      }
    }, {
      key: "_detach",
      value: function _detach() {
        if (this._backdropTimer) {
          clearTimeout(this._backdropTimer);
          this._backdropTimer = null;
        }
        stopVideoPreview();
      }
    }, {
      key: "featured",
      set: function set(data) {
        var _this2 = this;
        if (!data || !data.channel) {
          this.alpha = 0;
          stopVideoPreview();
          return;
        }
        this.alpha = 1;
        var channel = data.channel,
          _data$provinceName = data.provinceName,
          provinceName = _data$provinceName === void 0 ? '' : _data$provinceName,
          _data$allowVideoPrevi = data.allowVideoPreview,
          allowVideoPreview = _data$allowVideoPrevi === void 0 ? true : _data$allowVideoPrevi;
        var actives = channel.ActiveList || Object.values(channel.Actives || {});
        var mainActive = actives.length > 0 ? actives[0] : null;
        var isLive = Boolean(mainActive);
        var isPremiere = Boolean(mainActive && mainActive.IsPremiere);

        // Programar vista previa de video en vivo por 10 segundos cubriendo exactamente el ArtworkWrap completo (x: 840, w: 1080)
        if (allowVideoPreview && isLive && mainActive.VideoId) {
          scheduleVideoPreview({
            videoId: mainActive.VideoId,
            rect: {
              x: 840,
              y: 96,
              w: 1080,
              h: 350
            },
            cinematicFade: true,
            delayMs: 1500
          });
        } else {
          stopVideoPreview();
        }
        var badgeText = 'ON DEMAND';
        var badgeColor = COLORS.BG_ELEVATED;
        var badgeW = 144;
        if (isLive) {
          badgeText = isPremiere ? '★ ESTRENO' : '● EN VIVO';
          badgeColor = isPremiere ? COLORS.PREMIERE_BADGE : COLORS.NETFLIX_RED;
          badgeW = isPremiere ? 136 : 128;
        }
        this.tag('Info.StatusBadge').patch({
          w: badgeW,
          color: badgeColor,
          Label: {
            x: badgeW / 2,
            text: {
              text: badgeText
            }
          }
        });
        var metaParts = [];
        if (channel.ChannelCity) {
          metaParts.push(provinceName && provinceName !== channel.ChannelCity ? "".concat(channel.ChannelCity, ", ").concat(provinceName) : channel.ChannelCity);
        }
        if (actives.length > 1) {
          metaParts.push("".concat(actives.length, " transmisiones en simult\xE1neo"));
        } else if (!isLive) {
          var upcomingCount = channel.Upcoming ? Object.keys(channel.Upcoming).length : 0;
          if (upcomingCount > 0) {
            metaParts.push("".concat(upcomingCount, " pr\xF3ximas en gu\xEDa"));
          }
        }
        this.tag('Info.MetaText').patch({
          x: badgeW + 16,
          text: {
            text: metaParts.join('  •  ')
          }
        });
        var avatarUrl = channel.ChannelImgUrl ? getOptimizedImageUrl(channel.ChannelImgUrl, 80, '', 65) : '';
        if (avatarUrl) {
          if (this._lastAvatarUrl !== avatarUrl) {
            this._lastAvatarUrl = avatarUrl;
            this.tag('Info.Avatar').alpha = 0.001;
            this.tag('Info.Avatar').src = avatarUrl;
          }
          this.tag('Info.ChannelName').x = 60;
        } else {
          this._lastAvatarUrl = '';
          this.tag('Info.Avatar').alpha = 0;
          this.tag('Info.ChannelName').x = 0;
        }
        this.tag('Info.ChannelName').text.text = channel.ChannelName || '';
        if (isLive) {
          this.tag('Info.Headline').text.text = mainActive.Title || 'Transmisión en directo';
          this.tag('Info.Description').text.text = channel.ChannelDescription || 'Señal de streaming en vivo.';
        } else {
          this.tag('Info.Headline').text.text = channel.ChannelDescription || 'Explorá los programas y emisiones recientes de este canal.';
          this.tag('Info.Description').text.text = channel.ChannelCity ? "Canal de streaming desde ".concat(channel.ChannelCity, ".") : 'Seleccioná OK para ver su historial y grilla de transmisiones.';
        }
        var ctaText = '▶  OK para ver en vivo';
        if (actives.length > 1) {
          ctaText = "\u25B6  OK para elegir transmisi\xF3n (".concat(actives.length, ")");
        } else if (!isLive) {
          ctaText = '📱  OK para QR del canal y transmisiones';
        }
        var ctaW = Math.max(290, ctaText.length * 11 + 36);
        this.tag('Info.CtaHint').patch({
          w: ctaW,
          Label: {
            text: {
              text: ctaText
            }
          }
        });

        // En la vista previa superior mostramos la foto de portada (Banner o última miniatura de transmisión;
        // en vivo mostramos la miniatura del stream activo)
        var bannerFormatted = channel.ChannelBannerUrl ? formatBannerUrl(channel.ChannelBannerUrl) : '';
        var isBannerPhoto = Boolean(!isLive && bannerFormatted);
        var rawBackdrop = isLive ? mainActive.ThumbnailUrl || bannerFormatted || channel.ChannelImgUrl || '' : bannerFormatted || channel.LatestPreviewThumb || channel.ChannelImgUrl || '';
        var nextSrc = rawBackdrop ? getOptimizedImageUrl(rawBackdrop, isBannerPhoto ? 960 : 720, isLive ? channel.LastActivityAt || 'live' : '', 80) : '';
        if (this._backdropTimer) {
          clearTimeout(this._backdropTimer);
          this._backdropTimer = null;
        }
        if (!nextSrc) {
          this._currentBackdropSrc = '';
          this.tag('ArtworkWrap.Backdrop').alpha = 0;
          return;
        }
        if (this._currentBackdropSrc === nextSrc) return;

        // Debounce de 260ms: si el usuario se desplaza rápido con el control remoto, no decodifica imágenes intermedias
        this._backdropTimer = setTimeout(function () {
          _this2._currentBackdropSrc = nextSrc;
          var backdrop = _this2.tag('ArtworkWrap.Backdrop');
          if (isBannerPhoto) {
            backdrop.patch({
              x: 0,
              y: 15,
              w: 1080,
              h: 320
            });
          } else {
            backdrop.patch({
              x: 0,
              y: -45,
              w: 1080,
              h: 440
            });
          }
          backdrop.alpha = 0.001;
          backdrop.src = nextSrc;
        }, 260);
      }
    }], [{
      key: "_template",
      value: function _template() {
        return {
          w: 1920,
          h: 350,
          clipping: true,
          BaseBg: {
            w: 1920,
            h: 350,
            rect: true,
            color: COLORS.BG_CANVAS
          },
          ArtworkWrap: {
            x: 840,
            y: 0,
            w: 1080,
            h: 350,
            clipping: true,
            Backdrop: {
              x: 0,
              y: -45,
              w: 1080,
              h: 440,
              alpha: 0
            },
            LeftGradient: {
              x: 0,
              y: 0,
              w: 520,
              h: 350,
              rect: true,
              colorLeft: COLORS.BG_CANVAS,
              colorRight: 0x00141414
            },
            RightGradient: {
              x: 900,
              y: 0,
              w: 180,
              h: 350,
              rect: true,
              colorLeft: 0x00141414,
              colorRight: 0xc0141414
            },
            TopGradient: {
              x: 0,
              y: 0,
              w: 1080,
              h: 70,
              rect: true,
              colorTop: 0xd9141414,
              colorBottom: 0x00141414
            },
            BottomGradient: {
              x: 0,
              y: 220,
              w: 1080,
              h: 130,
              rect: true,
              colorTop: 0x00141414,
              colorBottom: COLORS.BG_CANVAS
            }
          },
          Info: {
            x: 64,
            y: 22,
            StatusBadge: {
              h: 30,
              w: 140,
              rect: true,
              color: COLORS.NETFLIX_RED,
              Label: {
                mount: 0.5,
                x: 70,
                y: 16,
                text: {
                  text: 'EN VIVO',
                  fontSize: 16,
                  fontStyle: 'bold',
                  fontFace: TYPOGRAPHY.FONT_FAMILY,
                  textColor: COLORS.TEXT_WHITE
                }
              }
            },
            MetaText: {
              x: 156,
              y: 4,
              text: {
                text: '',
                fontSize: 20,
                fontFace: TYPOGRAPHY.FONT_FAMILY,
                textColor: COLORS.TEXT_GRAY,
                maxLines: 1,
                wordWrapWidth: 610,
                textOverflow: 'ellipsis'
              }
            },
            Avatar: {
              x: 0,
              y: 48,
              w: 46,
              h: 46,
              alpha: 0
            },
            ChannelName: {
              x: 0,
              y: 42,
              text: {
                text: '',
                fontSize: TYPOGRAPHY.FONT_SIZE_HERO,
                fontStyle: 'bold',
                fontFace: TYPOGRAPHY.FONT_FAMILY,
                textColor: COLORS.TEXT_WHITE,
                maxLines: 1,
                wordWrapWidth: 710,
                textOverflow: 'ellipsis'
              }
            },
            Headline: {
              x: 0,
              y: 108,
              text: {
                text: '',
                fontSize: 26,
                fontStyle: 'bold',
                fontFace: TYPOGRAPHY.FONT_FAMILY,
                textColor: COLORS.TEXT_LIGHT,
                maxLines: 2,
                wordWrapWidth: 760,
                lineHeight: 34,
                textOverflow: 'ellipsis'
              }
            },
            Description: {
              x: 0,
              y: 184,
              text: {
                text: '',
                fontSize: 20,
                fontFace: TYPOGRAPHY.FONT_FAMILY,
                textColor: COLORS.TEXT_GRAY,
                maxLines: 2,
                wordWrapWidth: 760,
                lineHeight: 28,
                textOverflow: 'ellipsis'
              }
            },
            CtaHint: {
              x: 0,
              y: 256,
              h: 44,
              w: 380,
              rect: true,
              color: 0x24ffffff,
              Label: {
                mountY: 0.5,
                x: 18,
                y: 23,
                text: {
                  text: '▶  OK para reproducir',
                  fontSize: 20,
                  fontStyle: 'bold',
                  fontFace: TYPOGRAPHY.FONT_FAMILY,
                  textColor: COLORS.TEXT_WHITE
                }
              }
            }
          }
        };
      }
    }]);
  }(Lightning$1.Component);

  var StatusDisplay = /*#__PURE__*/function (_Lightning$Component) {
    function StatusDisplay() {
      _classCallCheck(this, StatusDisplay);
      return _callSuper(this, StatusDisplay, arguments);
    }
    _inherits(StatusDisplay, _Lightning$Component);
    return _createClass(StatusDisplay, [{
      key: "_init",
      value: function _init() {
        this._pulseAnim = this.tag('Container.AccentBar').animation({
          duration: 1.1,
          repeat: -1,
          actions: [{
            p: 'w',
            v: {
              0: 48,
              0.5: 140,
              1: 48
            }
          }, {
            p: 'alpha',
            v: {
              0: 0.5,
              0.5: 1,
              1: 0.5
            }
          }]
        });
      }
    }, {
      key: "_detach",
      value: function _detach() {
        if (this._pulseAnim) {
          this._pulseAnim.stop();
        }
      }
    }, {
      key: "status",
      set: function set(data) {
        var isFetching = data.isFetching,
          isLoading = data.isLoading,
          hasChannels = data.hasChannels,
          hasFilteredChannels = data.hasFilteredChannels,
          searchText = data.searchText,
          hasActiveFilters = data.hasActiveFilters;
        var loading = Boolean(isFetching || isLoading);
        if (loading) {
          this.alpha = 1;
          this.tag('Container.Message').text.text = 'Cargando programación en vivo...';
          this.tag('Container.SubMessage').text.text = 'Verificando señales activas y depurando transmisiones';
          if (this._pulseAnim && !this._pulseAnim.isPlaying()) {
            this._pulseAnim.start();
          }
        } else if (!hasChannels && (searchText || hasActiveFilters || !hasFilteredChannels)) {
          if (this._pulseAnim) this._pulseAnim.stop();
          this.tag('Container.AccentBar').w = 64;
          this.tag('Container.AccentBar').alpha = 1;
          this.alpha = 1;
          this.tag('Container.Message').text.text = 'No encontramos canales con esos filtros';
          this.tag('Container.SubMessage').text.text = 'Probá limpiar la búsqueda o cambiar la provincia seleccionada en el menú superior.';
        } else if (!hasChannels) {
          if (this._pulseAnim) this._pulseAnim.stop();
          this.alpha = 1;
          this.tag('Container.Message').text.text = 'No se pudieron obtener los canales';
          this.tag('Container.SubMessage').text.text = 'Seleccioná "Actualizar" en la barra superior para reintentar.';
        } else {
          if (this._pulseAnim) this._pulseAnim.stop();
          this.alpha = 0;
        }
      }
    }], [{
      key: "_template",
      value: function _template() {
        return {
          w: 1920,
          h: 936,
          alpha: 0,
          Container: {
            mount: 0.5,
            x: 960,
            y: 440,
            AccentBar: {
              mount: 0.5,
              x: 0,
              y: -48,
              w: 64,
              h: 6,
              rect: true,
              color: COLORS.NETFLIX_RED
            },
            Message: {
              mountX: 0.5,
              x: 0,
              y: -16,
              text: {
                text: '',
                fontSize: 30,
                fontStyle: 'bold',
                fontFace: TYPOGRAPHY.FONT_FAMILY,
                textColor: COLORS.TEXT_WHITE,
                textAlign: 'center'
              }
            },
            SubMessage: {
              mountX: 0.5,
              x: 0,
              y: 34,
              text: {
                text: '',
                fontSize: 20,
                fontFace: TYPOGRAPHY.FONT_FAMILY,
                textColor: COLORS.TEXT_GRAY,
                textAlign: 'center'
              }
            }
          }
        };
      }
    }]);
  }(Lightning$1.Component);

  /**
   * Generador local ISO/IEC 18004 de códigos QR (Modo Byte UTF-8, Nivel ECC M, Versiones 1 a 10).
   * Renderiza directo en un <canvas> fuera de pantalla para Lightning.Tools.getCanvasTexture:
   * - Cero latencia de red, cero dependencias externas y sin problemas de CORS/SSL en Smart TVs.
   */

  // Tabla Versiones 1..10 (Nivel ECC M = formato bits 00):
  // [version, ecCodewordsPerBlock, g1Blocks, g1DataCw, g2Blocks, g2DataCw, alignmentCoords]
  var VERSION_TABLE_M = [null, [1, 10, 1, 16, 0, 0, []], [2, 16, 1, 28, 0, 0, [6, 18]], [3, 26, 1, 44, 0, 0, [6, 22]], [4, 18, 2, 32, 0, 0, [6, 26]], [5, 24, 2, 43, 0, 0, [6, 30]], [6, 16, 4, 27, 0, 0, [6, 34]], [7, 18, 4, 31, 0, 0, [6, 22, 38]], [8, 22, 2, 38, 2, 39, [6, 24, 42]], [9, 22, 3, 36, 2, 37, [6, 26, 46]], [10, 26, 4, 43, 1, 44, [6, 28, 50]]];
  var encodeUtf8Bytes = function encodeUtf8Bytes(str) {
    var utf8 = unescape(encodeURIComponent(String(str || '')));
    var out = [];
    for (var i = 0; i < utf8.length; i++) {
      out.push(utf8.charCodeAt(i) & 0xff);
    }
    return out;
  };
  var gfMul = function gfMul(x, y) {
    var z = 0;
    for (var i = 7; i >= 0; i--) {
      z = z << 1 ^ (z >>> 7) * 0x11d;
      z ^= (y >>> i & 1) * x;
    }
    return z;
  };
  var rsComputeDivisor = function rsComputeDivisor(degree) {
    var result = [];
    for (var i = 0; i < degree - 1; i++) result.push(0);
    result.push(1);
    var root = 1;
    for (var _i = 0; _i < degree; _i++) {
      for (var j = 0; j < result.length; j++) {
        result[j] = gfMul(result[j], root);
        if (j + 1 < result.length) {
          result[j] ^= result[j + 1];
        }
      }
      root = gfMul(root, 0x02);
    }
    return result;
  };
  var rsComputeRemainder = function rsComputeRemainder(data, divisor) {
    var result = divisor.map(function () {
      return 0;
    });
    for (var b = 0; b < data.length; b++) {
      var factor = data[b] ^ result.shift();
      result.push(0);
      for (var i = 0; i < divisor.length; i++) {
        result[i] ^= gfMul(divisor[i], factor);
      }
    }
    return result;
  };
  var appendBits = function appendBits(val, len, bitList) {
    for (var i = len - 1; i >= 0; i--) {
      bitList.push(val >>> i & 1);
    }
  };
  var getBit = function getBit(x, i) {
    return (x >>> i & 1) !== 0;
  };
  var maskPredicate = function maskPredicate(mask, x, y) {
    if (mask === 0) return (x + y) % 2 === 0;
    if (mask === 1) return y % 2 === 0;
    if (mask === 2) return x % 3 === 0;
    if (mask === 3) return (x + y) % 3 === 0;
    if (mask === 4) return (Math.floor(y / 2) + Math.floor(x / 3)) % 2 === 0;
    if (mask === 5) return x * y % 2 + x * y % 3 === 0;
    if (mask === 6) return (x * y % 2 + x * y % 3) % 2 === 0;
    return ((x + y) % 2 + x * y % 3) % 2 === 0;
  };
  var computePenaltyScore = function computePenaltyScore(modules, size) {
    var score = 0;

    // Regla 1: corridas de 5+ módulos iguales en filas y columnas
    for (var y = 0; y < size; y++) {
      var runColor = modules[y][0];
      var runLen = 1;
      for (var x = 1; x < size; x++) {
        if (modules[y][x] === runColor) {
          runLen++;
          if (runLen === 5) score += 3;else if (runLen > 5) score += 1;
        } else {
          runColor = modules[y][x];
          runLen = 1;
        }
      }
    }
    for (var _x = 0; _x < size; _x++) {
      var _runColor = modules[0][_x];
      var _runLen = 1;
      for (var _y = 1; _y < size; _y++) {
        if (modules[_y][_x] === _runColor) {
          _runLen++;
          if (_runLen === 5) score += 3;else if (_runLen > 5) score += 1;
        } else {
          _runColor = modules[_y][_x];
          _runLen = 1;
        }
      }
    }

    // Regla 2: bloques 2x2 del mismo color
    for (var _y2 = 0; _y2 < size - 1; _y2++) {
      for (var _x2 = 0; _x2 < size - 1; _x2++) {
        var c = modules[_y2][_x2];
        if (c === modules[_y2][_x2 + 1] && c === modules[_y2 + 1][_x2] && c === modules[_y2 + 1][_x2 + 1]) {
          score += 3;
        }
      }
    }
    return score;
  };
  var generateQrMatrix = function generateQrMatrix(text) {
    var bytes = encodeUtf8Bytes(text);
    var spec = null;
    for (var v = 1; v <= 10; v++) {
      var candidate = VERSION_TABLE_M[v];
      var _totalDataCw = candidate[2] * candidate[3] + candidate[4] * candidate[5];
      var countIndicatorBits = v <= 9 ? 8 : 16;
      var neededBits = 4 + countIndicatorBits + bytes.length * 8;
      if (neededBits <= _totalDataCw * 8) {
        spec = candidate;
        break;
      }
    }

    // Si excede 180+ bytes, truncar limpio para caber siempre en Versión 10
    var safeBytes = bytes;
    if (!spec) {
      spec = VERSION_TABLE_M[10];
      var maxBytes = spec[2] * spec[3] + spec[4] * spec[5] - 3;
      safeBytes = bytes.slice(0, maxBytes);
    }
    var version = spec[0];
    var ecCwPerBlock = spec[1];
    var g1Blocks = spec[2];
    var g1DataCw = spec[3];
    var g2Blocks = spec[4];
    var g2DataCw = spec[5];
    var alignCoords = spec[6];
    var totalDataCw = g1Blocks * g1DataCw + g2Blocks * g2DataCw;

    // 1. Armar flujo de bits en modo Byte (0100)
    var dataBits = [];
    appendBits(0x4, 4, dataBits);
    appendBits(safeBytes.length, version <= 9 ? 8 : 16, dataBits);
    for (var i = 0; i < safeBytes.length; i++) {
      appendBits(safeBytes[i], 8, dataBits);
    }

    // Terminador (hasta 4 ceros) + alineación a byte + pad 0xEC / 0x11
    var capacityBits = totalDataCw * 8;
    appendBits(0, Math.min(4, capacityBits - dataBits.length), dataBits);
    appendBits(0, (8 - dataBits.length % 8) % 8, dataBits);
    var dataCodewords = [];
    for (var _i2 = 0; _i2 < dataBits.length; _i2 += 8) {
      var byteVal = 0;
      for (var b = 0; b < 8; b++) {
        byteVal = byteVal << 1 | dataBits[_i2 + b];
      }
      dataCodewords.push(byteVal);
    }
    var padToggle = 0;
    while (dataCodewords.length < totalDataCw) {
      dataCodewords.push(padToggle % 2 === 0 ? 0xec : 0x11);
      padToggle++;
    }

    // 2. Dividir en bloques Reed-Solomon e intercalar
    var rsDivisor = rsComputeDivisor(ecCwPerBlock);
    var blocksData = [];
    var blocksEcc = [];
    var offset = 0;
    var totalBlocks = g1Blocks + g2Blocks;
    for (var _b = 0; _b < totalBlocks; _b++) {
      var blockLen = _b < g1Blocks ? g1DataCw : g2DataCw;
      var slice = dataCodewords.slice(offset, offset + blockLen);
      offset += blockLen;
      blocksData.push(slice);
      blocksEcc.push(rsComputeRemainder(slice, rsDivisor));
    }
    var interleaved = [];
    var maxDataLen = Math.max(g1DataCw, g2DataCw);
    for (var _i3 = 0; _i3 < maxDataLen; _i3++) {
      for (var _b2 = 0; _b2 < totalBlocks; _b2++) {
        if (_i3 < blocksData[_b2].length) {
          interleaved.push(blocksData[_b2][_i3]);
        }
      }
    }
    for (var _i4 = 0; _i4 < ecCwPerBlock; _i4++) {
      for (var _b3 = 0; _b3 < totalBlocks; _b3++) {
        interleaved.push(blocksEcc[_b3][_i4]);
      }
    }
    var allBits = [];
    for (var _i5 = 0; _i5 < interleaved.length; _i5++) {
      appendBits(interleaved[_i5], 8, allBits);
    }

    // 3. Construir grilla S x S y patrones funcionales
    var size = version * 4 + 17;
    var modules = [];
    var isFunction = [];
    for (var y = 0; y < size; y++) {
      var mRow = [];
      var fRow = [];
      for (var x = 0; x < size; x++) {
        mRow.push(false);
        fRow.push(false);
      }
      modules.push(mRow);
      isFunction.push(fRow);
    }
    var setFunc = function setFunc(x, y, isDark) {
      if (x < 0 || x >= size || y < 0 || y >= size) return;
      modules[y][x] = Boolean(isDark);
      isFunction[y][x] = true;
    };

    // Patrones de sincronismo (Timing)
    for (var _i6 = 0; _i6 < size; _i6++) {
      setFunc(6, _i6, _i6 % 2 === 0);
      setFunc(_i6, 6, _i6 % 2 === 0);
    }

    // 3 Finder patterns + separadores blancos
    var drawFinder = function drawFinder(cx, cy) {
      for (var dy = -4; dy <= 4; dy++) {
        for (var dx = -4; dx <= 4; dx++) {
          var xx = cx + dx;
          var yy = cy + dy;
          if (xx >= 0 && xx < size && yy >= 0 && yy < size) {
            var dist = Math.max(Math.abs(dx), Math.abs(dy));
            setFunc(xx, yy, dist !== 2 && dist !== 4);
          }
        }
      }
    };
    drawFinder(3, 3);
    drawFinder(size - 4, 3);
    drawFinder(3, size - 4);

    // Alignment patterns
    for (var _i7 = 0; _i7 < alignCoords.length; _i7++) {
      for (var j = 0; j < alignCoords.length; j++) {
        var isFinderCorner = _i7 === 0 && j === 0 || _i7 === 0 && j === alignCoords.length - 1 || _i7 === alignCoords.length - 1 && j === 0;
        if (!isFinderCorner) {
          var cx = alignCoords[j];
          var cy = alignCoords[_i7];
          for (var dy = -2; dy <= 2; dy++) {
            for (var dx = -2; dx <= 2; dx++) {
              setFunc(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
            }
          }
        }
      }
    }

    // Reservar bits de formato (y versión si V >= 7) antes de volcar datos
    var drawFormatBits = function drawFormatBits(mask) {
      // Nivel ECC M = 00 -> data = (0 << 3) | mask = mask
      var data = mask & 0x7;
      var rem = data;
      for (var _i8 = 0; _i8 < 10; _i8++) {
        rem = rem << 1 ^ (rem >>> 9) * 0x537;
      }
      var bits = (data << 10 | rem) ^ 0x5412;
      for (var _i9 = 0; _i9 <= 5; _i9++) setFunc(8, _i9, getBit(bits, _i9));
      setFunc(8, 7, getBit(bits, 6));
      setFunc(8, 8, getBit(bits, 7));
      setFunc(7, 8, getBit(bits, 8));
      for (var _i0 = 9; _i0 < 15; _i0++) setFunc(14 - _i0, 8, getBit(bits, _i0));
      for (var _i1 = 0; _i1 < 8; _i1++) setFunc(size - 1 - _i1, 8, getBit(bits, _i1));
      for (var _i10 = 8; _i10 < 15; _i10++) setFunc(8, size - 15 + _i10, getBit(bits, _i10));
      setFunc(8, size - 8, true);
    };
    drawFormatBits(0);
    if (version >= 7) {
      var rem = version;
      for (var _i11 = 0; _i11 < 12; _i11++) {
        rem = rem << 1 ^ (rem >>> 11) * 0x1f25;
      }
      var bits = version << 12 | rem;
      for (var _i12 = 0; _i12 < 18; _i12++) {
        var a = size - 11 + _i12 % 3;
        var _b4 = Math.floor(_i12 / 3);
        var bit = getBit(bits, _i12);
        setFunc(a, _b4, bit);
        setFunc(_b4, a, bit);
      }
    }

    // 4. Volcar bits en zigzag de derecha a izquierda
    var bitIdx = 0;
    for (var right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < size; vert++) {
        for (var _j = 0; _j < 2; _j++) {
          var _x3 = right - _j;
          var upward = (right + 1 & 2) === 0;
          var _y3 = upward ? size - 1 - vert : vert;
          if (!isFunction[_y3][_x3]) {
            modules[_y3][_x3] = bitIdx < allBits.length ? allBits[bitIdx] === 1 : false;
            bitIdx++;
          }
        }
      }
    }

    // 5. Elegir la mejor máscara (0..7) según menor penalización visual
    var bestMask = 0;
    var bestScore = Infinity;
    for (var mask = 0; mask < 8; mask++) {
      for (var _y4 = 0; _y4 < size; _y4++) {
        for (var _x4 = 0; _x4 < size; _x4++) {
          if (!isFunction[_y4][_x4] && maskPredicate(mask, _x4, _y4)) {
            modules[_y4][_x4] = !modules[_y4][_x4];
          }
        }
      }
      drawFormatBits(mask);
      var score = computePenaltyScore(modules, size);
      if (score < bestScore) {
        bestScore = score;
        bestMask = mask;
      }
      // Revertir para probar la siguiente máscara
      for (var _y5 = 0; _y5 < size; _y5++) {
        for (var _x5 = 0; _x5 < size; _x5++) {
          if (!isFunction[_y5][_x5] && maskPredicate(mask, _x5, _y5)) {
            modules[_y5][_x5] = !modules[_y5][_x5];
          }
        }
      }
    }
    for (var _y6 = 0; _y6 < size; _y6++) {
      for (var _x6 = 0; _x6 < size; _x6++) {
        if (!isFunction[_y6][_x6] && maskPredicate(bestMask, _x6, _y6)) {
          modules[_y6][_x6] = !modules[_y6][_x6];
        }
      }
    }
    drawFormatBits(bestMask);
    return modules;
  };

  /**
   * Crea una textura nativa de Lightning (StaticCanvasTexture) con quiet-zone blanca de 3.5+ módulos
   * y píxeles enteros ultra nítidos para escaneo instantáneo desde el sillón frente al TV.
   */
  var createQrCanvasTexture = function createQrCanvasTexture(Lightning, text) {
    var targetPx = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 248;
    var safeText = String(text || 'https://www.youtube.com');
    return Lightning.Tools.getCanvasTexture(function (cb) {
      var matrix = generateQrMatrix(safeText);
      var count = matrix.length;
      var quietModules = 4;
      var totalModules = count + quietModules * 2;
      var cellPx = Math.max(3, Math.floor(targetPx / totalModules));
      var padPx = Math.floor((targetPx - count * cellPx) / 2);
      var canvas = document.createElement('canvas');
      canvas.width = targetPx;
      canvas.height = targetPx;
      var ctx = canvas.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, targetPx, targetPx);
      ctx.fillStyle = '#0A0A0C';
      for (var y = 0; y < count; y++) {
        for (var x = 0; x < count; x++) {
          if (matrix[y][x]) {
            ctx.fillRect(padPx + x * cellPx, padPx + y * cellPx, cellPx, cellPx);
          }
        }
      }
      cb(null, canvas);
    }, "qr_".concat(targetPx, "_").concat(safeText));
  };

  var InfoModal = /*#__PURE__*/function (_Lightning$Component) {
    function InfoModal() {
      _classCallCheck(this, InfoModal);
      return _callSuper(this, InfoModal, arguments);
    }
    _inherits(InfoModal, _Lightning$Component);
    return _createClass(InfoModal, [{
      key: "_construct",
      value: function _construct() {
        this._mode = 'about'; // 'about' | 'channel'
        this._btnIndex = 0; // 0 = PrimaryBtn (si activo), 1 = CloseBtn
        this._hasPrimaryBtn = false;
        this._channel = null;
        this._onPlayChannel = null;
      }
    }, {
      key: "_init",
      value: function _init() {
        var _this = this;
        this.tag('Content.ChannelView.Avatar').on('txLoaded', function () {
          _this.tag('Content.ChannelView.Avatar').alpha = 1;
        });
        this.tag('Content.ChannelView.Avatar').on('txError', function () {
          _this.tag('Content.ChannelView.Avatar').alpha = 0;
        });
      }
    }, {
      key: "onClose",
      set: function set(callback) {
        this._onCloseCallback = callback;
      }
    }, {
      key: "modalData",
      set: function set(data) {
        if (!data || !data.channel) {
          this._mode = 'about';
          this._channel = null;
          this._onPlayChannel = null;
          this._hasPrimaryBtn = false;
          this._btnIndex = 1;
          this.tag('Content.AboutView').alpha = 1;
          this.tag('Content.ChannelView').alpha = 0;
          this.tag('Content.Actions.PrimaryBtn').alpha = 0;
          this.tag('Content.Actions.CloseBtn').x = 495;
          this._updateButtonsVisual();
          return;
        }
        this._mode = 'channel';
        this._channel = data.channel;
        this._onPlayChannel = data.onPlayChannel;
        var ch = data.channel;
        var activesCount = ch.Actives ? Object.keys(ch.Actives).length : 0;
        var upcomingCount = ch.Upcoming ? Object.keys(ch.Upcoming).length : 0;
        var showPrimary = Boolean(activesCount > 0 || !data.hideTransmissionsAction);
        this._hasPrimaryBtn = showPrimary;
        this._btnIndex = showPrimary ? 0 : 1;
        this.tag('Content.AboutView').alpha = 0;
        this.tag('Content.ChannelView').alpha = 1;
        var avatarSrc = ch.ChannelImgUrl ? getOptimizedImageUrl(ch.ChannelImgUrl, 160, '', 78) : '';
        if (avatarSrc) {
          this.tag('Content.ChannelView.Avatar').alpha = 0.001;
          this.tag('Content.ChannelView.Avatar').src = avatarSrc;
          this.tag('Content.ChannelView.Name').x = 196;
          this.tag('Content.ChannelView.Meta').x = 196;
          this.tag('Content.ChannelView.Name').text.wordWrapWidth = 576;
          this.tag('Content.ChannelView.Meta').text.wordWrapWidth = 576;
        } else {
          this.tag('Content.ChannelView.Avatar').alpha = 0;
          this.tag('Content.ChannelView.Name').x = 76;
          this.tag('Content.ChannelView.Meta').x = 76;
          this.tag('Content.ChannelView.Name').text.wordWrapWidth = 696;
          this.tag('Content.ChannelView.Meta').text.wordWrapWidth = 696;
        }
        this.tag('Content.ChannelView.Name').text.text = ch.ChannelName || '';
        var metaParts = [];
        if (activesCount > 0) metaParts.push('● EN VIVO AHORA');else metaParts.push('ON DEMAND');
        if (ch.ChannelCity) {
          metaParts.push(data.provinceName && data.provinceName !== ch.ChannelCity ? "\uD83D\uDCCD ".concat(ch.ChannelCity, ", ").concat(data.provinceName) : "\uD83D\uDCCD ".concat(ch.ChannelCity));
        }
        if (upcomingCount > 0) metaParts.push("".concat(upcomingCount, " pr\xF3ximas en gu\xEDa"));
        this.tag('Content.ChannelView.Meta').text.text = metaParts.join('   •   ');
        this.tag('Content.ChannelView.Description').text.text = ch.ChannelDescription || 'Sin descripción disponible para este canal.';
        var ytUrl = getYoutubeChannelUrl(ch);
        this.tag('Content.ChannelView.QrCard.QrImage').texture = createQrCanvasTexture(Lightning$1, ytUrl, 260);
        this.tag('Content.ChannelView.QrCard.QrUrl').text.text = formatYoutubeDisplayUrl(ytUrl);
        if (showPrimary) {
          this.tag('Content.Actions.PrimaryBtn').patch({
            alpha: 1,
            x: 350,
            w: 250,
            Label: {
              x: 125,
              text: {
                text: activesCount > 0 ? '▶  Ver en vivo' : '📅  Transmisiones'
              }
            }
          });
          this.tag('Content.Actions.CloseBtn').x = 625;
        } else {
          this.tag('Content.Actions.PrimaryBtn').alpha = 0;
          this.tag('Content.Actions.CloseBtn').x = 495;
        }
        this._updateButtonsVisual();
      }
    }, {
      key: "_updateButtonsVisual",
      value: function _updateButtonsVisual() {
        var primaryFocused = this._mode === 'channel' && this._hasPrimaryBtn && this._btnIndex === 0;
        var closeFocused = this._mode !== 'channel' || !this._hasPrimaryBtn || this._btnIndex === 1;
        this.tag('Content.Actions.PrimaryBtn').patch({
          color: primaryFocused ? COLORS.FOCUS_WHITE : COLORS.NETFLIX_RED,
          Label: {
            text: {
              textColor: primaryFocused ? COLORS.BG_BLACK : COLORS.TEXT_WHITE
            }
          }
        });
        this.tag('Content.Actions.CloseBtn').patch({
          color: closeFocused ? COLORS.FOCUS_WHITE : COLORS.BG_PANEL,
          Label: {
            text: {
              textColor: closeFocused ? COLORS.BG_BLACK : COLORS.TEXT_WHITE
            }
          }
        });
      }
    }, {
      key: "_handleLeft",
      value: function _handleLeft() {
        if (this._mode === 'channel' && this._hasPrimaryBtn && this._btnIndex === 1) {
          this._btnIndex = 0;
          this._updateButtonsVisual();
        }
        return true;
      }
    }, {
      key: "_handleRight",
      value: function _handleRight() {
        if (this._mode === 'channel' && this._hasPrimaryBtn && this._btnIndex === 0) {
          this._btnIndex = 1;
          this._updateButtonsVisual();
        }
        return true;
      }
    }, {
      key: "_handleEnter",
      value: function _handleEnter() {
        if (this._mode === 'channel' && this._hasPrimaryBtn && this._btnIndex === 0 && this._channel && this._onPlayChannel) {
          var targetChannel = this._channel;
          var playFn = this._onPlayChannel;
          if (this._onCloseCallback) this._onCloseCallback();
          playFn(targetChannel);
          return true;
        }
        if (this._onCloseCallback) this._onCloseCallback();
        return true;
      }
    }, {
      key: "_handleBack",
      value: function _handleBack() {
        if (this._onCloseCallback) this._onCloseCallback();
        return true;
      }
    }, {
      key: "_focus",
      value: function _focus() {
        this._updateButtonsVisual();
      }
    }, {
      key: "_getFocused",
      value: function _getFocused() {
        return this;
      }
    }], [{
      key: "_template",
      value: function _template() {
        return {
          w: 1920,
          h: 1080,
          rect: true,
          color: 0xd908080a,
          alpha: 0,
          Content: {
            mount: 0.5,
            x: 960,
            y: 540,
            w: 1220,
            h: 780,
            rect: true,
            color: COLORS.BG_DARK,
            shader: {
              type: Lightning$1.shaders.RoundedRectangle,
              radius: BORDER_RADIUS.LARGE,
              stroke: 2,
              strokeColor: COLORS.BORDER_LIGHT
            },
            TopAccent: {
              x: 0,
              y: 0,
              w: 1220,
              h: 6,
              rect: true,
              color: COLORS.NETFLIX_RED
            },
            // Vista 1: Acerca de Zapping Stream
            AboutView: {
              alpha: 1,
              Title: {
                x: 610,
                y: 48,
                mountX: 0.5,
                text: {
                  text: '¿Qué es Zapping Stream?',
                  fontSize: 42,
                  fontStyle: 'bold',
                  fontFace: TYPOGRAPHY.FONT_FAMILY,
                  textColor: COLORS.TEXT_WHITE
                }
              },
              Body: {
                x: 76,
                y: 132,
                text: {
                  text: 'Zapping Stream reúne todos los canales de streaming de Argentina en un solo lugar. Nuestro objetivo es brindarle a la comunidad un punto de acceso y descubrimiento de canales y contenidos locales por fuera del algoritmo.\n\nPodés navegar las señales en vivo al instante o explorar la guía de transmisiones programadas por día, provincia y ciudad.',
                  fontSize: 24,
                  fontFace: TYPOGRAPHY.FONT_FAMILY,
                  textColor: COLORS.TEXT_LIGHT,
                  wordWrapWidth: 1068,
                  lineHeight: 36
                }
              },
              ContactBox: {
                x: 76,
                y: 366,
                w: 1068,
                h: 108,
                rect: true,
                color: COLORS.BG_PANEL,
                shader: {
                  type: Lightning$1.shaders.RoundedRectangle,
                  radius: BORDER_RADIUS.MEDIUM
                },
                ContactText: {
                  mount: 0.5,
                  x: 534,
                  y: 54,
                  text: {
                    text: '¿Querés sumar tu canal o solicitar la baja de contenido?\nEscribinos a: contacto@zappingstream.com',
                    fontSize: 23,
                    fontStyle: 'bold',
                    fontFace: TYPOGRAPHY.FONT_FAMILY,
                    textColor: COLORS.TEXT_WHITE,
                    wordWrapWidth: 1000,
                    lineHeight: 34,
                    textAlign: 'center'
                  }
                }
              },
              Legal: {
                x: 76,
                y: 504,
                text: {
                  text: 'Al utilizar esta aplicación aceptás los Términos de Servicio de YouTube y la Política de Privacidad de Google. Los logotipos, miniaturas, nombres y descripciones se obtienen de YouTube API Services.\n\nDirectorio independiente: no alojamos ni retransmitimos contenido propio. Todos los videos y marcas pertenecen a sus respectivos creadores.',
                  fontSize: 19,
                  fontFace: TYPOGRAPHY.FONT_FAMILY,
                  textColor: COLORS.TEXT_GRAY,
                  wordWrapWidth: 1068,
                  lineHeight: 28
                }
              }
            },
            // Vista 2: Ficha de Canal Individual (desde Guía de Transmisiones)
            ChannelView: {
              alpha: 0,
              Avatar: {
                x: 76,
                y: 62,
                w: 96,
                h: 96,
                alpha: 0,
                shader: {
                  type: Lightning$1.shaders.RoundedRectangle,
                  radius: 48
                }
              },
              Name: {
                x: 196,
                y: 64,
                text: {
                  text: '',
                  fontSize: 40,
                  fontStyle: 'bold',
                  fontFace: TYPOGRAPHY.FONT_FAMILY,
                  textColor: COLORS.TEXT_WHITE,
                  maxLines: 1,
                  wordWrapWidth: 576,
                  textOverflow: 'ellipsis'
                }
              },
              Meta: {
                x: 196,
                y: 120,
                text: {
                  text: '',
                  fontSize: 21,
                  fontStyle: 'bold',
                  fontFace: TYPOGRAPHY.FONT_FAMILY,
                  textColor: COLORS.NETFLIX_RED,
                  maxLines: 1,
                  wordWrapWidth: 576,
                  textOverflow: 'ellipsis'
                }
              },
              Description: {
                x: 76,
                y: 196,
                text: {
                  text: '',
                  fontSize: 23,
                  fontFace: TYPOGRAPHY.FONT_FAMILY,
                  textColor: COLORS.TEXT_LIGHT,
                  wordWrapWidth: 696,
                  maxLines: 11,
                  lineHeight: 35,
                  textOverflow: 'ellipsis'
                }
              },
              QrCard: {
                x: 816,
                y: 62,
                w: 328,
                h: 432,
                rect: true,
                color: COLORS.BG_PANEL,
                shader: {
                  type: Lightning$1.shaders.RoundedRectangle,
                  radius: BORDER_RADIUS.LARGE
                },
                QrImage: {
                  x: 34,
                  y: 26,
                  w: 260,
                  h: 260
                },
                QrTitle: {
                  mountX: 0.5,
                  x: 164,
                  y: 306,
                  text: {
                    text: '📱 Canal en YouTube',
                    fontSize: 22,
                    fontStyle: 'bold',
                    fontFace: TYPOGRAPHY.FONT_FAMILY,
                    textColor: COLORS.TEXT_WHITE
                  }
                },
                QrSub: {
                  mountX: 0.5,
                  x: 164,
                  y: 340,
                  text: {
                    text: 'Escaneá con la cámara del celu',
                    fontSize: 17,
                    fontFace: TYPOGRAPHY.FONT_FAMILY,
                    textColor: COLORS.TEXT_GRAY
                  }
                },
                QrUrl: {
                  mountX: 0.5,
                  x: 164,
                  y: 376,
                  text: {
                    text: '',
                    fontSize: 17,
                    fontStyle: 'bold',
                    fontFace: TYPOGRAPHY.FONT_FAMILY,
                    textColor: COLORS.ACCENT_BLUE,
                    maxLines: 1,
                    wordWrapWidth: 296,
                    textOverflow: 'ellipsis'
                  }
                }
              }
            },
            // Botonera inferior
            Actions: {
              y: 676,
              PrimaryBtn: {
                alpha: 0,
                x: 370,
                w: 230,
                h: 56,
                rect: true,
                color: COLORS.NETFLIX_RED,
                shader: {
                  type: Lightning$1.shaders.RoundedRectangle,
                  radius: BORDER_RADIUS.MEDIUM
                },
                Label: {
                  mount: 0.5,
                  x: 115,
                  y: 29,
                  text: {
                    text: '▶  Ver canal',
                    fontSize: 22,
                    fontStyle: 'bold',
                    fontFace: TYPOGRAPHY.FONT_FAMILY,
                    textColor: COLORS.TEXT_WHITE
                  }
                }
              },
              CloseBtn: {
                x: 495,
                w: 230,
                h: 56,
                rect: true,
                color: COLORS.FOCUS_WHITE,
                shader: {
                  type: Lightning$1.shaders.RoundedRectangle,
                  radius: BORDER_RADIUS.MEDIUM
                },
                Label: {
                  mount: 0.5,
                  x: 115,
                  y: 29,
                  text: {
                    text: 'Volver',
                    fontSize: 22,
                    fontStyle: 'bold',
                    fontFace: TYPOGRAPHY.FONT_FAMILY,
                    textColor: COLORS.BG_BLACK
                  }
                }
              }
            }
          }
        };
      }
    }]);
  }(Lightning$1.Component);

  var TVPlayer = /*#__PURE__*/function (_Lightning$Component) {
    function TVPlayer() {
      _classCallCheck(this, TVPlayer);
      return _callSuper(this, TVPlayer, arguments);
    }
    _inherits(TVPlayer, _Lightning$Component);
    return _createClass(TVPlayer, [{
      key: "_init",
      value: function _init() {
        this._timer = null;
        this._isClosing = false;
        this._focusInterval = null;
        this._isPlaying = true;
        this._ccEnabled = false;
        this._loadedWithCcPolicy = false;
        this._hasStatusMeta = false;
      }
    }, {
      key: "_active",
      value: function _active() {
        this._isClosing = false;
        this._ccEnabled = false;
        this._loadedWithCcPolicy = false;
        this._createIframe(0);
        this._wakeUpControls();
      }
    }, {
      key: "_inactive",
      value: function _inactive() {
        this._destroyIframe();
        this._clearTimer();
        this._clearFocusLock();
      }
    }, {
      key: "playbackMeta",
      set: function set(meta) {
        this._updateStatusPopup(meta);
      }
    }, {
      key: "videoId",
      set: function set(id) {
        this._videoId = id;
        if (this.active) {
          this._destroyIframe();
          this._createIframe(0);
        }
      }
    }, {
      key: "onClose",
      set: function set(callback) {
        this._onCloseCallback = callback;
      }
    }, {
      key: "_updateStatusPopup",
      value: function _updateStatusPopup(meta) {
        if (!meta) {
          this._hasStatusMeta = false;
          this.tag('StatusPopup').alpha = 0;
          return;
        }
        this._hasStatusMeta = true;
        var isLive = Boolean(meta.isLive);
        var isPremiere = Boolean(meta.isPremiere);
        var isPast = Boolean(meta.isPast);
        var refDateStr = meta.referenceDate || '';
        var labelText = '';
        var accentColor = COLORS.NETFLIX_RED;
        var today = new Date();
        var parsedDate = refDateStr ? new Date(refDateStr) : null;
        var hasValidDate = Boolean(parsedDate && !isNaN(parsedDate.getTime()));
        var formatShortDate = function formatShortDate(d) {
          return d.toLocaleDateString('es-AR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
          });
        };
        if (isLive) {
          if (isPremiere) {
            labelText = '★ Estreno';
            accentColor = COLORS.PREMIERE_BADGE;
          } else {
            labelText = '● En vivo';
            accentColor = COLORS.NETFLIX_RED;
          }
        } else if (isPast || hasValidDate && parsedDate.getTime() <= Date.now()) {
          accentColor = isPremiere ? COLORS.PREMIERE_BADGE : COLORS.BORDER_LIGHT;
          if (hasValidDate && isSameLocalDay(parsedDate, today)) {
            labelText = isPremiere ? 'Estrenado hoy' : 'Emitido hoy';
          } else if (hasValidDate) {
            var formatted = formatShortDate(parsedDate);
            labelText = isPremiere ? "Estrenado el ".concat(formatted) : "Emitido el ".concat(formatted);
          } else {
            labelText = isPremiere ? 'Estrenado' : 'Emitido';
          }
        } else {
          // Transmisión futura programada
          accentColor = isPremiere ? COLORS.PREMIERE_BADGE : COLORS.ACCENT_BLUE;
          if (hasValidDate && isSameLocalDay(parsedDate, today)) {
            labelText = isPremiere ? 'Estreno programado hoy' : 'Programado hoy';
          } else if (hasValidDate) {
            var _formatted = formatShortDate(parsedDate);
            labelText = isPremiere ? "Estreno el ".concat(_formatted) : "Programado el ".concat(_formatted);
          } else {
            labelText = isPremiere ? 'Estreno programado' : 'Programado';
          }
        }
        var boxW = Math.max(190, Math.round(labelText.length * 12.2) + 56);
        this.tag('StatusPopup').patch({
          w: boxW,
          Label: {
            x: Math.round((boxW - 6) / 2),
            text: {
              text: labelText
            }
          },
          RightAccent: {
            x: boxW - 6,
            color: accentColor
          }
        });
      }
    }, {
      key: "_sendPlayerCommand",
      value: function _sendPlayerCommand(func) {
        var args = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : [];
        if (this._iframe && this._iframe.contentWindow) {
          this._iframe.contentWindow.postMessage(JSON.stringify({
            event: 'command',
            func: func,
            args: args
          }), '*');
        }
      }
    }, {
      key: "_applyCaptionsState",
      value: function _applyCaptionsState() {
        if (!this._iframe || !this._iframe.contentWindow) return;
        if (this._ccEnabled) {
          this._sendPlayerCommand('loadModule', ['captions']);
          this._sendPlayerCommand('loadModule', ['cc']);
          this._sendPlayerCommand('setOption', ['captions', 'track', {
            languageCode: 'es'
          }]);
          this._sendPlayerCommand('setOption', ['cc', 'track', {
            languageCode: 'es'
          }]);
          this._sendPlayerCommand('setOption', ['captions', 'reload', true]);
        } else {
          this._sendPlayerCommand('setOption', ['captions', 'track', {}]);
          this._sendPlayerCommand('setOption', ['cc', 'track', {}]);
          this._sendPlayerCommand('unloadModule', ['captions']);
          this._sendPlayerCommand('unloadModule', ['cc']);
        }
      }
    }, {
      key: "_createIframe",
      value: function _createIframe() {
        var _this = this;
        var resumeSeconds = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
        if (this._iframe || !this._videoId) return;
        this._currentTime = resumeSeconds > 0 ? resumeSeconds : 0;
        this._duration = 0;
        this._appliedInitialCc = false;
        this._messageListener = function (event) {
          try {
            var data = JSON.parse(event.data);
            if (data.event === 'onReady') {
              _this._sendPlayerCommand('setPlaybackQualityRange', ['hd720', 'hd1080']);
              _this._sendPlayerCommand('setPlaybackQuality', ['hd1080']);
              _this._applyCaptionsState();
            } else if (data.event === 'infoDelivery' && data.info) {
              if (data.info.currentTime !== undefined) _this._currentTime = data.info.currentTime;
              if (data.info.duration !== undefined) _this._duration = data.info.duration;
              if (data.info.playerState === 1 && !_this._appliedInitialCc) {
                _this._appliedInitialCc = true;
                _this._sendPlayerCommand('setPlaybackQualityRange', ['hd720', 'hd1080']);
                _this._applyCaptionsState();
              }
            }
          } catch (err) {
            // Ignorar mensajes externos que no sean JSON
          }
        };
        window.addEventListener('message', this._messageListener);
        var isRemoteHttps = window.location && window.location.protocol === 'https:' && window.location.hostname !== 'localhost';
        var originParam = isRemoteHttps ? "&origin=".concat(encodeURIComponent(window.location.origin)) : '';
        var ccPolicy = this._ccEnabled ? 1 : 0;
        var ccLang = this._ccEnabled ? '&cc_lang_pref=es' : '';
        var startParam = resumeSeconds > 2 ? "&start=".concat(Math.floor(resumeSeconds)) : '';
        this._loadedWithCcPolicy = this._ccEnabled;
        this._iframe = document.createElement('iframe');
        this._iframe.className = 'tv-iframe';
        this._iframe.src = "https://www.youtube-nocookie.com/embed/".concat(this._videoId, "?autoplay=1&fs=1&vq=hd1080&modestbranding=1&rel=0&hl=es&cc_load_policy=").concat(ccPolicy).concat(ccLang).concat(startParam, "&enablejsapi=1").concat(originParam);
        this._iframe.frameBorder = '0';
        this._iframe.referrerPolicy = 'strict-origin-when-cross-origin';
        this._iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        this._iframe.allowFullscreen = true;
        this._iframe.style.position = 'absolute';
        this._iframe.style.top = '0';
        this._iframe.style.left = '0';
        this._iframe.style.width = '100vw';
        this._iframe.style.height = '100vh';
        this._iframe.style.zIndex = '0';
        this._iframe.style.border = 'none';
        this._iframe.onload = function () {
          if (_this._iframe && _this._iframe.contentWindow) {
            _this._iframe.contentWindow.postMessage(JSON.stringify({
              event: 'listening'
            }), '*');
            setTimeout(function () {
              return _this._applyCaptionsState();
            }, 600);
          }
        };
        document.body.appendChild(this._iframe);
        this._isPlaying = true;
        this._updateControlsText();
      }
    }, {
      key: "_destroyIframe",
      value: function _destroyIframe() {
        if (this._messageListener) {
          window.removeEventListener('message', this._messageListener);
          this._messageListener = null;
        }
        if (this._iframe) {
          this._sendPlayerCommand('stopVideo', []);
          if (this._iframe.parentNode) {
            this._iframe.parentNode.removeChild(this._iframe);
          }
          this._iframe = null;
        }
        this._clearFocusLock();
      }
    }, {
      key: "_clearFocusLock",
      value: function _clearFocusLock() {
        if (this._focusInterval) {
          clearInterval(this._focusInterval);
          this._focusInterval = null;
        }
      }
    }, {
      key: "_wakeUpControls",
      value: function _wakeUpControls() {
        var _this2 = this;
        this.tag('Controls').alpha = 1;
        if (this._hasStatusMeta) {
          this.tag('StatusPopup').alpha = 1;
        }
        this._clearTimer();
        this._timer = setTimeout(function () {
          _this2.tag('Controls').alpha = 0;
          _this2.tag('StatusPopup').alpha = 0;
          _this2._timer = null;
        }, 4000);
      }
    }, {
      key: "_clearTimer",
      value: function _clearTimer() {
        if (this._timer) {
          clearTimeout(this._timer);
          this._timer = null;
        }
      }
    }, {
      key: "_updateControlsText",
      value: function _updateControlsText() {
        var textNode = this.tag('Controls.Text');
        if (this._isPlaying) {
          textNode.text.text = '↩ Volver   •   OK: Pausar   •   ◀ 15s ▶';
        } else {
          textNode.text.text = '⏸ PAUSADO   •   OK: Reproducir   •   ◀ 15s ▶';
        }
        this.tag('Controls.CcPill').patch({
          color: this._ccEnabled ? COLORS.FOCUS_WHITE : COLORS.BG_PANEL,
          Label: {
            text: {
              text: this._ccEnabled ? '▲▼ CC: ACTIVADO' : '▲▼ CC: OFF',
              textColor: this._ccEnabled ? COLORS.BG_BLACK : COLORS.TEXT_LIGHT
            }
          }
        });
      }
    }, {
      key: "_toggleCaptions",
      value: function _toggleCaptions() {
        this._ccEnabled = !this._ccEnabled;
        this._updateControlsText();
        this._wakeUpControls();
        if (!this._ccEnabled) {
          this._applyCaptionsState();
          return;
        }
        if (!this._loadedWithCcPolicy) {
          var resumeAt = this._duration > 0 && this._currentTime > 2 ? this._currentTime : 0;
          this._destroyIframe();
          this._createIframe(resumeAt);
        } else {
          this._applyCaptionsState();
        }
      }
    }, {
      key: "_handleBack",
      value: function _handleBack() {
        if (this._isClosing) return true;
        this._isClosing = true;
        if (this._onCloseCallback) {
          this._onCloseCallback();
        }
        return true;
      }
    }, {
      key: "_handleEnter",
      value: function _handleEnter() {
        this._isPlaying = !this._isPlaying;
        this._sendPlayerCommand(this._isPlaying ? 'playVideo' : 'pauseVideo', []);
        this._updateControlsText();
        this._wakeUpControls();
        return true;
      }
    }, {
      key: "_handleUp",
      value: function _handleUp() {
        this._toggleCaptions();
        return true;
      }
    }, {
      key: "_handleDown",
      value: function _handleDown() {
        this._toggleCaptions();
        return true;
      }
    }, {
      key: "_handleLeft",
      value: function _handleLeft() {
        this._seek(-15);
        return true;
      }
    }, {
      key: "_handleRight",
      value: function _handleRight() {
        this._seek(15);
        return true;
      }
    }, {
      key: "_seek",
      value: function _seek(seconds) {
        if (this._iframe && this._iframe.contentWindow) {
          this._currentTime = Math.max(0, this._currentTime + seconds);
          if (this._duration > 0) {
            this._currentTime = Math.min(this._currentTime, this._duration);
          }
          this._sendPlayerCommand('seekTo', [this._currentTime, true]);
          this._wakeUpControls();
        }
      }
    }, {
      key: "_handleKey",
      value: function _handleKey(e) {
        if (e && (e.keyCode === 460 || e.keyCode === 10221 || e.key === 'Caption' || e.key === 'Subtitle' || e.key === 'c' || e.key === 'C')) {
          this._toggleCaptions();
          return true;
        }
        this._wakeUpControls();
        return false;
      }
    }], [{
      key: "_template",
      value: function _template() {
        return {
          w: 1920,
          h: 1080,
          rect: true,
          color: COLORS.TRANSPARENT,
          // Popup superior izquierdo: controles de reproducción y CC
          Controls: {
            x: 64,
            y: 48,
            alpha: 1,
            w: 840,
            h: 60,
            rect: true,
            color: 0xe8101014,
            RedAccent: {
              x: 0,
              y: 0,
              w: 6,
              h: 60,
              rect: true,
              color: COLORS.NETFLIX_RED
            },
            Text: {
              mountY: 0.5,
              x: 26,
              y: 31,
              text: {
                text: '↩ Volver   •   OK: Pausar   •   ◀ 15s ▶',
                fontSize: 21,
                fontStyle: 'bold',
                fontFace: TYPOGRAPHY.FONT_FAMILY,
                textColor: COLORS.TEXT_WHITE
              }
            },
            CcPill: {
              mountX: 1,
              mountY: 0.5,
              x: 822,
              y: 30,
              w: 210,
              h: 40,
              rect: true,
              color: COLORS.BG_PANEL,
              Label: {
                mount: 0.5,
                x: 105,
                y: 21,
                text: {
                  text: '▲▼ CC: OFF',
                  fontSize: 19,
                  fontStyle: 'bold',
                  fontFace: TYPOGRAPHY.FONT_FAMILY,
                  textColor: COLORS.TEXT_GRAY
                }
              }
            }
          },
          // Popup superior derecho: estado de la transmisión (En vivo / Estreno / Emitido...)
          StatusPopup: {
            mountX: 1,
            x: 1856,
            y: 48,
            alpha: 1,
            w: 240,
            h: 60,
            rect: true,
            color: 0xe8101014,
            Label: {
              mount: 0.5,
              x: 117,
              y: 31,
              text: {
                text: '● En vivo',
                fontSize: 21,
                fontStyle: 'bold',
                fontFace: TYPOGRAPHY.FONT_FAMILY,
                textColor: COLORS.TEXT_WHITE
              }
            },
            RightAccent: {
              x: 234,
              y: 0,
              w: 6,
              h: 60,
              rect: true,
              color: COLORS.NETFLIX_RED
            }
          }
        };
      }
    }]);
  }(Lightning$1.Component);

  var VideoCard = /*#__PURE__*/function (_Lightning$Component) {
    function VideoCard() {
      _classCallCheck(this, VideoCard);
      return _callSuper(this, VideoCard, arguments);
    }
    _inherits(VideoCard, _Lightning$Component);
    return _createClass(VideoCard, [{
      key: "_init",
      value: function _init() {
        var _this = this;
        this.tag('Image').on('txLoaded', function () {
          _this.tag('Image').alpha = 1;
          _this.tag('Fallback').alpha = 0;
        });
        this.tag('Image').on('txError', function () {
          _this._showFallbackOnly();
        });
      }
    }, {
      key: "_showFallbackOnly",
      value: function _showFallbackOnly() {
        this.tag('Image').alpha = 0;
        this.tag('Fallback').alpha = 1;
        if (typeof this.onImageError === 'function') {
          this.onImageError();
        }
      }
    }, {
      key: "item",
      set: function set(data) {
        if (!data) return;
        var oldSrc = this._finalSrc;
        var isLogoMode = Boolean(data.isLogoMode);
        this._fallbackText = data.fallbackText || data.altText || '';
        this.onClick = data.onClick;
        this.onImageError = data.onImageError;
        var cardW = this.w || 340;
        var cardH = this.h || 191;

        // Ajustar geometría de la imagen: logo cuadrado centrado para On Demand vs 16:9 completo para Vivo/EPG
        if (isLogoMode) {
          var logoSize = 128;
          this.tag('Image').patch({
            mount: 0.5,
            x: Math.round(cardW / 2),
            y: Math.round(cardH / 2),
            w: logoSize,
            h: logoSize
          });
          this.tag('BottomScrim').alpha = 0;
        } else {
          this.tag('Image').patch({
            mount: 0,
            x: 0,
            y: 0,
            w: cardW,
            h: cardH
          });
          this.tag('BottomScrim').alpha = 1;
        }
        var initials = this._fallbackText ? this._fallbackText.trim().split(/\s+/).slice(0, 2).map(function (w) {
          return w.charAt(0).toUpperCase();
        }).join('') : 'TV';
        this.tag('Fallback.Initials').text.text = initials;
        var targetImgWidth = isLogoMode ? 180 : Math.max(340, Math.round(cardW));
        var nextSrc = data.imageUrl ? getOptimizedImageUrl(data.imageUrl, targetImgWidth, data.cacheKey, 78) : '';
        if (nextSrc) {
          if (oldSrc !== nextSrc || !this.tag('Image').src) {
            this._finalSrc = nextSrc;
            this.tag('Fallback').alpha = 1;
            this.tag('Image').alpha = 0.001;
            this.tag('Image').src = nextSrc;
          }
        } else {
          this._finalSrc = '';
          this._showFallbackOnly();
        }
        this._updateBadge(data);
      }
    }, {
      key: "_updateBadge",
      value: function _updateBadge(_ref) {
        var isLive = _ref.isLive,
          isPremiere = _ref.isPremiere,
          isPast = _ref.isPast,
          isUpcoming = _ref.isUpcoming;
        var badge = this.tag('Badge');
        var label = this.tag('Badge.Text');
        var dot = this.tag('Badge.Dot');
        var text = '';
        var hasDot = false;
        var bgColor = COLORS.LIVE_BADGE;
        var textColor = COLORS.TEXT_WHITE;
        if (isLive) {
          bgColor = isPremiere ? COLORS.PREMIERE_BADGE : COLORS.LIVE_BADGE;
          text = isPremiere ? 'ESTRENO' : 'EN VIVO';
          hasDot = true;
        } else if (isPast) {
          bgColor = 0xd918181c;
          textColor = COLORS.TEXT_LIGHT;
          text = isPremiere ? 'ESTRENADO' : 'EMITIDO';
        } else if (isUpcoming) {
          bgColor = 0xd9272730;
          textColor = COLORS.TEXT_WHITE;
          text = isPremiere ? 'ESTRENO PROG.' : 'PRÓXIMO';
        } else {
          badge.alpha = 0;
          return;
        }
        badge.alpha = 1;
        badge.color = bgColor;
        label.text.text = text;
        label.text.textColor = textColor;
        if (hasDot) {
          dot.alpha = 1;
          label.x = 21;
          badge.w = Math.round(text.length * 9.5) + 30;
        } else {
          dot.alpha = 0;
          label.x = 10;
          badge.w = Math.round(text.length * 9.5) + 20;
        }
      }
    }, {
      key: "_handleEnter",
      value: function _handleEnter() {
        if (this.onClick) {
          this.onClick(this);
        }
      }
    }], [{
      key: "_template",
      value: function _template() {
        return {
          w: 340,
          h: 191,
          rect: true,
          color: 0xff1e1e26,
          clipping: true,
          Fallback: {
            w: function w(_w) {
              return _w;
            },
            h: function h(_h) {
              return _h;
            },
            rect: true,
            color: 0xff22222c,
            Initials: {
              mount: 0.5,
              x: function x(w) {
                return w / 2;
              },
              y: function y(h) {
                return h / 2;
              },
              text: {
                text: '',
                fontSize: 40,
                fontStyle: 'bold',
                fontFace: TYPOGRAPHY.FONT_FAMILY,
                textColor: 0x44ffffff
              }
            }
          },
          Image: {
            x: 0,
            y: 0,
            w: 340,
            h: 191,
            alpha: 0.001
          },
          BottomScrim: {
            x: 0,
            y: function y(h) {
              return h - 48;
            },
            w: function w(_w2) {
              return _w2;
            },
            h: 48,
            rect: true,
            colorTop: 0x00000000,
            colorBottom: 0xb0000000
          },
          // Badge sin shader RoundedRectangle para aliviar al máximo la GPU del televisor
          Badge: {
            mountX: 1,
            mountY: 1,
            x: function x(w) {
              return w - 10;
            },
            y: function y(h) {
              return h - 10;
            },
            h: 28,
            w: 96,
            rect: true,
            color: COLORS.LIVE_BADGE,
            alpha: 0,
            Dot: {
              w: 7,
              h: 7,
              x: 9,
              mountY: 0.5,
              y: 14,
              rect: true,
              color: COLORS.TEXT_WHITE,
              alpha: 0
            },
            Text: {
              x: 9,
              mountY: 0.5,
              y: 15,
              text: {
                text: '',
                fontSize: 15,
                fontStyle: 'bold',
                fontFace: TYPOGRAPHY.FONT_FAMILY,
                textColor: COLORS.TEXT_WHITE
              }
            }
          }
        };
      }
    }]);
  }(Lightning$1.Component);

  var DAY_BTN_W = 204;
  var DAY_BTN_STEP = 218; // 204 + 14 gap
  var DAYS_PAST = 6;
  var DAYS_FUTURE = 7;
  var TODAY_DAY_INDEX = DAYS_PAST; // Índice 6 = Hoy (rango -6 a +7 = 14 días, sin repetir el día de la semana anterior)
  var THUMB_H$1 = 207; // 368 * 9 / 16 (16:9 exacto)
  var META_H = 155;
  var EVENT_W = 368;
  var EVENT_H = THUMB_H$1 + META_H; // 362
  var EVENT_STEP = 388; // 368 + 20 gap
  var ROW_STRIDE = 384; // 362 + 22 gap
  var SIDEBAR_W = 236;
  var TRACK_X = 316;
  var USABLE_TRACK_W = 1920 - (TRACK_X + 8) - SPACING.SAFE_X; // 1532 (4 cards exactas)
  var TRACK_BOUNDS_W = USABLE_TRACK_W + 16;
  var BORDER$2 = 4;

  // ==========================================
  // 1. Píldora de Día (DayButton)
  // ==========================================
  var DayButton = /*#__PURE__*/function (_Lightning$Component) {
    function DayButton() {
      _classCallCheck(this, DayButton);
      return _callSuper(this, DayButton, arguments);
    }
    _inherits(DayButton, _Lightning$Component);
    return _createClass(DayButton, [{
      key: "item",
      set: function set(data) {
        this._item = data;
        this.tag('Label').text.text = data.label;
        this._updateState();
      }
    }, {
      key: "isSelected",
      set: function set(val) {
        this._isSelected = Boolean(val);
        this._updateState();
      }
    }, {
      key: "_updateState",
      value: function _updateState() {
        var focused = this.hasFocus();
        if (focused) {
          this.patch({
            color: COLORS.FOCUS_WHITE,
            Label: {
              text: {
                textColor: COLORS.BG_BLACK,
                fontStyle: 'bold'
              }
            },
            SelectedDot: {
              alpha: this._isSelected ? 1 : 0
            }
          });
        } else if (this._isSelected) {
          this.patch({
            color: COLORS.NETFLIX_RED,
            Label: {
              text: {
                textColor: COLORS.TEXT_WHITE,
                fontStyle: 'bold'
              }
            },
            SelectedDot: {
              alpha: 0
            }
          });
        } else {
          this.patch({
            color: COLORS.BG_PANEL,
            Label: {
              text: {
                textColor: COLORS.TEXT_GRAY,
                fontStyle: 'normal'
              }
            },
            SelectedDot: {
              alpha: 0
            }
          });
        }
      }
    }, {
      key: "_focus",
      value: function _focus() {
        this._updateState();
      }
    }, {
      key: "_unfocus",
      value: function _unfocus() {
        this._updateState();
      }
    }, {
      key: "_handleEnter",
      value: function _handleEnter() {
        if (this._item) {
          this.fireAncestors('$onDaySelected', this._item.date);
        }
        return true;
      }
    }], [{
      key: "_template",
      value: function _template() {
        return {
          w: DAY_BTN_W,
          h: 54,
          rect: true,
          color: COLORS.BG_PANEL,
          shader: {
            type: Lightning$1.shaders.RoundedRectangle,
            radius: BORDER_RADIUS.PILL
          },
          Label: {
            mount: 0.5,
            x: DAY_BTN_W / 2,
            y: 27,
            text: {
              text: '',
              fontSize: 23,
              fontFace: TYPOGRAPHY.FONT_FAMILY,
              textColor: COLORS.TEXT_LIGHT
            }
          },
          SelectedDot: {
            alpha: 0,
            mountX: 0.5,
            x: DAY_BTN_W / 2,
            y: 45,
            w: 32,
            h: 4,
            rect: true,
            color: COLORS.NETFLIX_RED
          }
        };
      }
    }]);
  }(Lightning$1.Component); // ==========================================
  // 2. Tarjeta de Programa Individual (EpgEvent)
  // ==========================================
  var EpgEvent = /*#__PURE__*/function (_Lightning$Component2) {
    function EpgEvent() {
      _classCallCheck(this, EpgEvent);
      return _callSuper(this, EpgEvent, arguments);
    }
    _inherits(EpgEvent, _Lightning$Component2);
    return _createClass(EpgEvent, [{
      key: "item",
      set: function set(data) {
        this._item = data;
        var ev = data.ev;
        var start = formatTimeOnly(ev.EffectiveStartTime || ev.ScheduledStartTime);
        var timeText = start;
        if (ev.IsPast && !ev.Live) {
          var endStr = ev.ActualEndTime || ev.EndedAt;
          if (endStr) {
            timeText = "".concat(start, " - ").concat(formatTimeOnly(endStr));
          }
        } else if (ev.Live) {
          timeText = "\u25CF ".concat(start);
        }
        var badgeW = Math.max(Math.round(timeText.length * 10.8) + 22, 84);
        this.tag('CardBody.TimeBadge').patch({
          w: badgeW,
          color: ev.Live ? COLORS.NETFLIX_RED : 0xd90a0a0c,
          Label: {
            text: {
              text: timeText,
              textColor: COLORS.TEXT_WHITE
            }
          }
        });
        var hasStreamThumb = Boolean(ev.ThumbnailUrl);
        var rawImageUrl = ev.ThumbnailUrl || ev.channel.ChannelImgUrl || '';
        this.tag('CardBody.VideoWrapper').item = {
          imageUrl: rawImageUrl,
          isLogoMode: !hasStreamThumb,
          cacheKey: ev.Live ? ev.channel.LastActivityAt || 'live' : '',
          altText: ev.Title,
          fallbackText: ev.channel.ChannelName,
          isLive: Boolean(ev.Live),
          isPremiere: Boolean(ev.IsPremiere || ev.WasPremiere),
          isPast: Boolean(ev.IsPast && !ev.Live),
          isUpcoming: Boolean(!ev.IsPast && !ev.Live)
        };
        var fullTitle = (ev.Title || 'Transmisión programada').trim();
        var isVeryLongTitle = fullTitle.length > 88;
        this.tag('CardBody.MetaArea.Title').patch({
          text: {
            text: fullTitle,
            fontSize: isVeryLongTitle ? 20 : 22,
            lineHeight: isVeryLongTitle ? 24 : 27
          }
        });
      }
    }, {
      key: "_focus",
      value: function _focus() {
        this.patch({
          zIndex: 10,
          FocusRing: {
            alpha: 1
          },
          CardBody: {
            MetaArea: {
              color: COLORS.BG_ELEVATED,
              Title: {
                text: {
                  textColor: COLORS.TEXT_WHITE
                }
              }
            }
          }
        });
      }
    }, {
      key: "_unfocus",
      value: function _unfocus() {
        this.patch({
          zIndex: 1,
          FocusRing: {
            alpha: 0
          },
          CardBody: {
            MetaArea: {
              color: COLORS.BG_CARD,
              Title: {
                text: {
                  textColor: COLORS.TEXT_LIGHT
                }
              }
            }
          }
        });
      }
    }, {
      key: "_handleEnter",
      value: function _handleEnter() {
        if (this._item && this._item.navigateYouTube && this._item.ev) {
          this._item.navigateYouTube("https://www.youtube.com/watch?v=".concat(this._item.ev.VideoId), this._item.ev);
        }
        return true;
      }
    }], [{
      key: "_template",
      value: function _template() {
        return {
          w: EVENT_W,
          h: EVENT_H,
          CardBody: {
            w: EVENT_W,
            h: EVENT_H,
            rect: true,
            color: COLORS.BG_DARK,
            clipping: true,
            VideoWrapper: {
              x: 0,
              y: 0,
              w: EVENT_W,
              h: THUMB_H$1,
              type: VideoCard
            },
            TimeBadge: {
              x: 10,
              y: 10,
              h: 32,
              w: 104,
              rect: true,
              color: 0xd90a0a0c,
              zIndex: 2,
              Label: {
                x: 11,
                mountY: 0.5,
                y: 17,
                text: {
                  text: '',
                  fontSize: 18,
                  fontStyle: 'bold',
                  fontFace: TYPOGRAPHY.FONT_FAMILY,
                  textColor: COLORS.TEXT_WHITE
                }
              }
            },
            MetaArea: {
              x: 0,
              y: THUMB_H$1,
              w: EVENT_W,
              h: META_H,
              rect: true,
              color: COLORS.BG_CARD,
              clipping: true,
              Title: {
                x: 12,
                y: 10,
                w: EVENT_W - 24,
                text: {
                  text: '',
                  fontSize: 22,
                  fontFace: TYPOGRAPHY.FONT_FAMILY,
                  textColor: COLORS.TEXT_LIGHT,
                  wordWrap: true,
                  wordWrapWidth: EVENT_W - 24,
                  wordBreak: true,
                  maxLines: 0,
                  lineHeight: 27
                }
              }
            }
          },
          FocusRing: {
            alpha: 0,
            Top: {
              x: -BORDER$2,
              y: -BORDER$2,
              w: EVENT_W + BORDER$2 * 2,
              h: BORDER$2,
              rect: true,
              color: COLORS.FOCUS_WHITE
            },
            Bottom: {
              x: -BORDER$2,
              y: EVENT_H,
              w: EVENT_W + BORDER$2 * 2,
              h: BORDER$2,
              rect: true,
              color: COLORS.FOCUS_WHITE
            },
            Left: {
              x: -BORDER$2,
              y: 0,
              w: BORDER$2,
              h: EVENT_H,
              rect: true,
              color: COLORS.FOCUS_WHITE
            },
            Right: {
              x: EVENT_W,
              y: 0,
              w: BORDER$2,
              h: EVENT_H,
              rect: true,
              color: COLORS.FOCUS_WHITE
            }
          }
        };
      }
    }]);
  }(Lightning$1.Component); // ==========================================
  // 3. Fila de Canal Completa (EpgRow)
  // ==========================================
  var EpgRow = /*#__PURE__*/function (_Lightning$Component3) {
    function EpgRow() {
      _classCallCheck(this, EpgRow);
      return _callSuper(this, EpgRow, arguments);
    }
    _inherits(EpgRow, _Lightning$Component3);
    return _createClass(EpgRow, [{
      key: "_construct",
      value: function _construct() {
        this._index = 1; // 0 = Sidebar del canal, 1..N = Eventos
        this._poolSize = 10;
        this._eventsPool = null;
      }
    }, {
      key: "_init",
      value: function _init() {
        var _this = this;
        this.tag('Sidebar.Card.Logo').on('txLoaded', function () {
          _this.tag('Sidebar.Card.Logo').alpha = 1;
        });
        this.tag('Sidebar.Card.Logo').on('txError', function () {
          _this.tag('Sidebar.Card.Logo').alpha = 0;
        });
      }
    }, {
      key: "_createPool",
      value: function _createPool() {
        if (!this._eventsPool) {
          var items = [];
          for (var i = 0; i < this._poolSize; i++) {
            items.push({
              type: EpgEvent,
              alpha: 0,
              x: -9999
            });
          }
          this.tag('TrackBounds.Slider.Items').children = items;
          this._eventsPool = this.tag('TrackBounds.Slider.Items').children;
        }
      }
    }, {
      key: "item",
      set: function set(data) {
        var isSameChannel = this._item && this._item.row.channel.ChannelName === data.row.channel.ChannelName;
        this._item = data;
        var row = data.row,
          toggleInfo = data.toggleInfo;
        var logoSrc = row.channel.ChannelImgUrl ? getOptimizedImageUrl(row.channel.ChannelImgUrl, 108, '', 78) : '';
        if (logoSrc) {
          if (this._lastLogoSrc !== logoSrc) {
            this._lastLogoSrc = logoSrc;
            this.tag('Sidebar.Card.Logo').alpha = 0.001;
            this.tag('Sidebar.Card.Logo').src = logoSrc;
          }
        } else {
          this._lastLogoSrc = '';
          this.tag('Sidebar.Card.Logo').alpha = 0;
        }
        var hasLive = Boolean(row.events && row.events.some(function (e) {
          return e.Live;
        }));
        this.tag('Sidebar.Card.LiveDot').alpha = hasLive ? 1 : 0;
        this.tag('Sidebar.Card.Name').text.text = row.channel.ChannelName || '';
        this._toggleInfo = function () {
          if (toggleInfo) toggleInfo(row.channel);
        };
        this._eventsData = row.events || [];
        this._createPool();
        var liveIndex = this._eventsData.findIndex(function (e) {
          return e.Live;
        });
        var defaultIndex = liveIndex !== -1 ? liveIndex + 1 : 1;
        if (isSameChannel) {
          if (this._index > this._eventsData.length) {
            this._index = Math.max(1, this._eventsData.length);
          }
        } else {
          this._index = defaultIndex;
        }
        this._eventsPool.forEach(function (ev) {
          ev._currentDataIdx = -1;
          ev.alpha = 0;
          ev.x = -9999;
        });
        this._updateSidebarFocusVisual();
        this._updateScroll();
      }
    }, {
      key: "_updateSidebarFocusVisual",
      value: function _updateSidebarFocusVisual() {
        var sidebarActive = this.hasFocus() && this._index === 0;
        this.tag('Sidebar.SidebarFocusRing').alpha = sidebarActive ? 1 : 0;
        this.tag('Sidebar.Card.InfoPill').color = sidebarActive ? COLORS.FOCUS_WHITE : COLORS.BG_PANEL;
        this.tag('Sidebar.Card.InfoPill.Label').text.textColor = sidebarActive ? COLORS.BG_BLACK : COLORS.TEXT_GRAY;
      }
    }, {
      key: "_focus",
      value: function _focus() {
        this._updateSidebarFocusVisual();
      }
    }, {
      key: "_unfocus",
      value: function _unfocus() {
        this._updateSidebarFocusVisual();
      }
    }, {
      key: "_handleLeft",
      value: function _handleLeft() {
        if (this._index > 0) {
          this._index--;
          this._updateSidebarFocusVisual();
          this._updateScroll();
          this._refocus();
          return true;
        }
        return false;
      }
    }, {
      key: "_handleRight",
      value: function _handleRight() {
        if (this._eventsData && this._index < this._eventsData.length) {
          this._index++;
          this._updateSidebarFocusVisual();
          this._updateScroll();
          this._refocus();
          return true;
        }
        return false;
      }
    }, {
      key: "_updateScroll",
      value: function _updateScroll() {
        if (!this._eventsData || this._eventsData.length === 0) return;
        var evIndex = Math.max(0, this._index - 1);
        var usableW = USABLE_TRACK_W;
        var totalW = this._eventsData.length * EVENT_STEP - 20;
        var targetX = 8;
        if (this._index > 0 && totalW > usableW) {
          var rawX = -(evIndex * EVENT_STEP) + 8;
          var minX = usableW - totalW + 8;
          targetX = Math.max(minX, Math.min(8, rawX));
        }
        this.tag('TrackBounds.Slider').x = targetX;
        var leftVisibleCoord = Math.max(0, -targetX);
        var rightVisibleCoord = leftVisibleCoord + TRACK_BOUNDS_W;
        var startIdx = Math.max(0, Math.floor(leftVisibleCoord / EVENT_STEP) - 1);
        var endIdx = Math.min(this._eventsData.length - 1, Math.ceil(rightVisibleCoord / EVENT_STEP) + 1);
        this._eventsPool.forEach(function (ev) {
          if (ev._currentDataIdx !== -1 && (ev._currentDataIdx < startIdx || ev._currentDataIdx > endIdx)) {
            ev.alpha = 0;
            ev._currentDataIdx = -1;
            ev.x = -9999;
          }
        });
        for (var i = startIdx; i <= endIdx; i++) {
          var data = this._eventsData[i];
          var poolIndex = i % this._poolSize;
          var evComponent = this._eventsPool[poolIndex];
          if (evComponent._currentDataIdx !== i) {
            evComponent.patch({
              x: i * EVENT_STEP,
              alpha: 1,
              item: {
                ev: data,
                navigateYouTube: this._item.navigateYouTube
              }
            });
            evComponent._currentDataIdx = i;
          }
        }
      }
    }, {
      key: "_getFocused",
      value: function _getFocused() {
        if (this._index === 0) return this;
        if (!this._eventsData || this._eventsData.length === 0) return this;
        var evIndex = this._index - 1;
        var poolIndex = evIndex % this._poolSize;
        return this._eventsPool[poolIndex];
      }
    }, {
      key: "_handleEnter",
      value: function _handleEnter() {
        if (this._index === 0 && this._toggleInfo) {
          this._toggleInfo();
          return true;
        }
        return false;
      }
    }], [{
      key: "_template",
      value: function _template() {
        return {
          w: 1920,
          h: EVENT_H,
          Sidebar: {
            x: SPACING.SAFE_X,
            y: 0,
            w: SIDEBAR_W,
            h: EVENT_H,
            Card: {
              w: SIDEBAR_W,
              h: EVENT_H,
              rect: true,
              color: COLORS.BG_DARK,
              Logo: {
                x: Math.round((SIDEBAR_W - 72) / 2),
                y: 26,
                w: 72,
                h: 72,
                alpha: 0
              },
              LiveDot: {
                alpha: 0,
                x: 142,
                y: 84,
                w: 13,
                h: 13,
                rect: true,
                color: COLORS.NETFLIX_RED
              },
              Name: {
                x: 12,
                y: 114,
                w: SIDEBAR_W - 24,
                text: {
                  text: '',
                  fontSize: 23,
                  fontStyle: 'bold',
                  fontFace: TYPOGRAPHY.FONT_FAMILY,
                  textColor: COLORS.TEXT_WHITE,
                  wordWrap: true,
                  wordWrapWidth: SIDEBAR_W - 24,
                  maxLines: 0,
                  textAlign: 'center',
                  lineHeight: 28
                }
              },
              InfoPill: {
                x: 24,
                y: EVENT_H - 58,
                w: SIDEBAR_W - 48,
                h: 42,
                rect: true,
                color: COLORS.BG_PANEL,
                Label: {
                  mount: 0.5,
                  x: (SIDEBAR_W - 48) / 2,
                  y: 22,
                  text: {
                    text: 'Info canal',
                    fontSize: 19,
                    fontStyle: 'bold',
                    fontFace: TYPOGRAPHY.FONT_FAMILY,
                    textColor: COLORS.TEXT_GRAY
                  }
                }
              }
            },
            SidebarFocusRing: {
              alpha: 0,
              Top: {
                x: -BORDER$2,
                y: -BORDER$2,
                w: SIDEBAR_W + BORDER$2 * 2,
                h: BORDER$2,
                rect: true,
                color: COLORS.FOCUS_WHITE
              },
              Bottom: {
                x: -BORDER$2,
                y: EVENT_H,
                w: SIDEBAR_W + BORDER$2 * 2,
                h: BORDER$2,
                rect: true,
                color: COLORS.FOCUS_WHITE
              },
              Left: {
                x: -BORDER$2,
                y: 0,
                w: BORDER$2,
                h: EVENT_H,
                rect: true,
                color: COLORS.FOCUS_WHITE
              },
              Right: {
                x: SIDEBAR_W,
                y: 0,
                w: BORDER$2,
                h: EVENT_H,
                rect: true,
                color: COLORS.FOCUS_WHITE
              }
            }
          },
          TrackBounds: {
            x: TRACK_X,
            y: -8,
            w: TRACK_BOUNDS_W,
            h: EVENT_H + 16,
            clipping: true,
            Slider: {
              x: 8,
              y: 8,
              Items: {}
            }
          }
        };
      }
    }]);
  }(Lightning$1.Component); // ==========================================
  // 4. Guía Principal de Transmisiones (ScheduleGrid)
  // ==========================================
  var ScheduleGrid = /*#__PURE__*/function (_Lightning$Component4) {
    function ScheduleGrid() {
      _classCallCheck(this, ScheduleGrid);
      return _callSuper(this, ScheduleGrid, arguments);
    }
    _inherits(ScheduleGrid, _Lightning$Component4);
    return _createClass(ScheduleGrid, [{
      key: "_construct",
      value: function _construct() {
        this._focusY = 0;
        this._dayIndex = TODAY_DAY_INDEX;
        this._rowsComponents = null;
        this._rowsData = [];
        this._validationSeq = 0;
        this._isValidatingDay = false;
        this._rebuildDaysList(true);
      }
    }, {
      key: "_rebuildDaysList",
      value: function _rebuildDaysList() {
        var _this2 = this;
        var resetSelection = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
        this._today = new Date();
        this._today.setHours(0, 0, 0, 0);
        this._days = [];
        for (var i = -DAYS_PAST; i <= DAYS_FUTURE; i++) {
          var d = new Date(this._today);
          d.setDate(this._today.getDate() + i);
          d.setHours(0, 0, 0, 0);
          this._days.push(d);
        }
        if (resetSelection || !this._selectedDate) {
          this._selectedDate = new Date(this._today);
          this._dayIndex = TODAY_DAY_INDEX;
        } else {
          var foundIdx = this._days.findIndex(function (d) {
            return isSameLocalDay(d, _this2._selectedDate);
          });
          if (foundIdx !== -1) {
            this._dayIndex = foundIdx;
            this._selectedDate = new Date(this._days[foundIdx]);
          } else {
            this._selectedDate = new Date(this._today);
            this._dayIndex = TODAY_DAY_INDEX;
          }
        }
      }
    }, {
      key: "_renderDayButtons",
      value: function _renderDayButtons() {
        var _this3 = this;
        var daysItems = this._days.map(function (d, i) {
          var label = d.toLocaleDateString('es-AR', {
            weekday: 'short',
            day: 'numeric',
            month: 'numeric'
          });
          if (d.getTime() === _this3._today.getTime()) {
            label = 'Hoy';
          }
          return {
            type: DayButton,
            x: i * DAY_BTN_STEP,
            item: {
              date: d,
              label: label
            }
          };
        });
        this.tag('DaysRailBounds.Slider.Items').children = daysItems;
        this._dayButtons = this.tag('DaysRailBounds.Slider.Items').children;
        this._centerDaySlider();
      }
    }, {
      key: "_ensureDaysCurrent",
      value: function _ensureDaysCurrent() {
        var now = new Date();
        now.setHours(0, 0, 0, 0);
        if (!this._today || now.getTime() !== this._today.getTime()) {
          this._rebuildDaysList(true);
          if (this._dayButtons) {
            this._renderDayButtons();
          }
        }
      }
    }, {
      key: "_init",
      value: function _init() {
        this._renderDayButtons();
      }
    }, {
      key: "_centerDaySlider",
      value: function _centerDaySlider() {
        var railW = 1920 - SPACING.SAFE_X * 2;
        var totalW = this._days.length * DAY_BTN_STEP - 14;
        var centerOffset = Math.round((railW - DAY_BTN_W) / 2);
        var rawX = -(this._dayIndex * DAY_BTN_STEP) + centerOffset;
        var minX = railW - totalW;
        var targetX = Math.max(minX, Math.min(0, rawX));
        this.tag('DaysRailBounds.Slider').x = targetX;
      }
    }, {
      key: "_channelHasEventsOnDate",
      value: function _channelHasEventsOnDate(channel, dateObj) {
        var buckets = [channel.Actives, channel.Upcoming, channel.Past];
        for (var b = 0; b < buckets.length; b++) {
          var bucket = buckets[b];
          if (!bucket) continue;
          var vals = Object.values(bucket);
          for (var i = 0; i < vals.length; i++) {
            var v = vals[i];
            if (!v || !v.VideoId) continue;
            var ds = v.EffectiveStartTime || v.ActualStartTime || v.ScheduledStartTime || v.AddedAt;
            if (!ds) continue;
            var parsed = new Date(ds);
            if (!isNaN(parsed.getTime()) && isSameLocalDay(parsed, dateObj)) {
              return true;
            }
          }
        }
        return false;
      }
    }, {
      key: "_pickBestDayForChannels",
      value: function _pickBestDayForChannels(channels) {
        var _this4 = this;
        if (!channels || channels.length === 0) return null;
        var hasOnDay = function hasOnDay(dateObj) {
          return channels.some(function (ch) {
            return _this4._channelHasEventsOnDate(ch, dateObj);
          });
        };
        if (hasOnDay(this._today)) {
          return {
            date: new Date(this._today),
            dayIdx: TODAY_DAY_INDEX
          };
        }
        for (var idx = TODAY_DAY_INDEX - 1; idx >= 0; idx--) {
          if (hasOnDay(this._days[idx])) {
            return {
              date: new Date(this._days[idx]),
              dayIdx: idx
            };
          }
        }
        for (var _idx = TODAY_DAY_INDEX + 1; _idx < this._days.length; _idx++) {
          if (hasOnDay(this._days[_idx])) {
            return {
              date: new Date(this._days[_idx]),
              dayIdx: _idx
            };
          }
        }
        return {
          date: new Date(this._today),
          dayIdx: TODAY_DAY_INDEX
        };
      }
    }, {
      key: "config",
      set: function set(data) {
        this._ensureDaysCurrent();
        this._channels = data.channels || [];
        this._navigateYouTube = data.navigateYouTube;
        this._toggleInfo = data.toggleInfo;
        this._abrirCanal = data.abrirCanal;
        this._abrirCanalOnStreams = data.abrirCanalOnStreams;
        this._abrirCanalOnDemand = data.abrirCanalOnDemand;
        if (data.resetToToday) {
          this._selectedDate = new Date(this._today);
          this._dayIndex = TODAY_DAY_INDEX;
          this._focusY = 0;
          this._centerDaySlider();
        } else if (data.autoFocusBestDay) {
          var best = this._pickBestDayForChannels(this._channels);
          if (best) {
            this._selectedDate = best.date;
            this._dayIndex = best.dayIdx;
            this._centerDaySlider();
          }
          this._pendingAutoFocusRow = true;
        }
        this._prepareAndBuildSelectedDay();
      }
    }, {
      key: "_prepareAndBuildSelectedDay",
      value: function () {
        var _prepareAndBuildSelectedDay2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
          var _this5 = this;
          var seq, targetDate, _yield$ensureDateChan, cleaned, removedCount;
          return _regenerator().w(function (_context) {
            while (1) switch (_context.n) {
              case 0:
                seq = ++this._validationSeq;
                targetDate = this._selectedDate;
                if (this._dayButtons) {
                  this._dayButtons.forEach(function (btn, idx) {
                    btn.isSelected = _this5._days[idx].getTime() === targetDate.getTime();
                  });
                }
                if (!(!isDatePrevalidated(targetDate) && this._channels && this._channels.length > 0)) {
                  _context.n = 3;
                  break;
                }
                this._isValidatingDay = true;
                this.tag('EpgContainerBounds').alpha = 0;
                this.tag('StateMsg').patch({
                  alpha: 1,
                  text: {
                    text: 'Verificando transmisiones disponibles...'
                  }
                });
                _context.n = 1;
                return ensureDateChannelsValidated(this._channels, targetDate);
              case 1:
                _yield$ensureDateChan = _context.v;
                cleaned = _yield$ensureDateChan.channels;
                removedCount = _yield$ensureDateChan.removedCount;
                if (!(seq !== this._validationSeq)) {
                  _context.n = 2;
                  break;
                }
                return _context.a(2);
              case 2:
                this._isValidatingDay = false;
                this._channels = cleaned;
                if (removedCount > 0) {
                  this.fireAncestors('$onChannelsSanitized');
                }
              case 3:
                if (!(seq !== this._validationSeq)) {
                  _context.n = 4;
                  break;
                }
                return _context.a(2);
              case 4:
                this._isValidatingDay = false;
                this._buildGrid();
              case 5:
                return _context.a(2);
            }
          }, _callee, this);
        }));
        function _prepareAndBuildSelectedDay() {
          return _prepareAndBuildSelectedDay2.apply(this, arguments);
        }
        return _prepareAndBuildSelectedDay;
      }()
    }, {
      key: "_buildGrid",
      value: function _buildGrid() {
        var rowsData = [];
        var selectedDate = this._selectedDate;
        this._channels.forEach(function (channel) {
          var events = [];
          var seenIds = new Set();
          var tryPush = function tryPush(v, isLive, isPast) {
            if (!v || !v.VideoId || seenIds.has(v.VideoId)) return;
            var effectiveStart = v.EffectiveStartTime || v.ActualStartTime || v.ScheduledStartTime || v.AddedAt;
            if (!effectiveStart) return;
            var vDate = new Date(effectiveStart);
            if (isNaN(vDate.getTime()) || !isSameLocalDay(vDate, selectedDate)) return;
            seenIds.add(v.VideoId);
            events.push(_objectSpread2(_objectSpread2({}, v), {}, {
              EffectiveStartTime: effectiveStart,
              ScheduledStartTime: effectiveStart,
              Live: isLive,
              IsPast: isPast,
              channel: channel
            }));
          };
          if (channel.Actives) {
            Object.values(channel.Actives).forEach(function (v) {
              return tryPush(v, true, false);
            });
          }
          if (channel.Upcoming) {
            Object.values(channel.Upcoming).forEach(function (v) {
              return tryPush(v, Boolean(v.Live), false);
            });
          }
          if (channel.Past) {
            Object.values(channel.Past).forEach(function (v) {
              return tryPush(v, false, true);
            });
          }
          if (events.length > 0) {
            events.sort(function (a, b) {
              var ta = new Date(a.EffectiveStartTime).getTime() || 0;
              var tb = new Date(b.EffectiveStartTime).getTime() || 0;
              return ta - tb;
            });
            rowsData.push({
              channel: channel,
              events: events
            });
          }
        });
        rowsData.sort(function (a, b) {
          return a.channel.ChannelName.localeCompare(b.channel.ChannelName);
        });
        this._rowsData = rowsData;
        if (rowsData.length === 0) {
          this.tag('EpgContainerBounds').alpha = 0;
          this.tag('StateMsg').patch({
            alpha: 1,
            text: {
              text: 'No hay transmisiones programadas para este día.'
            }
          });
        } else {
          this.tag('StateMsg').alpha = 0;
          this.tag('EpgContainerBounds').alpha = 1;
        }
        if (!this._rowsComponents) {
          this._poolSize = 6;
          var rowItems = [];
          for (var i = 0; i < this._poolSize; i++) {
            rowItems.push({
              type: EpgRow,
              alpha: 0,
              y: -9999
            });
          }
          this.tag('EpgContainerBounds.Slider.Items').children = rowItems;
          this._rowsComponents = this.tag('EpgContainerBounds.Slider.Items').children;
        }
        this._rowsComponents.forEach(function (row) {
          row._currentDataIdx = -1;
          row.alpha = 0;
          row.y = -9999;
        });
        if (this._pendingAutoFocusRow) {
          this._pendingAutoFocusRow = false;
          this._focusY = this._rowsData.length > 0 ? 1 : 0;
        } else if (this._focusY > this._rowsData.length) {
          this._focusY = this._rowsData.length;
        }
        this._updateScrollVertical();
        if (this.hasFocus()) {
          this._refocus();
        }
      }
    }, {
      key: "$onDaySelected",
      value: function $onDaySelected(date) {
        this._selectedDate = date;
        this._focusY = 0;
        this._prepareAndBuildSelectedDay();
      }
    }, {
      key: "_handleUp",
      value: function _handleUp() {
        if (this._focusY > 0) {
          this._focusY--;
          this._updateScrollVertical();
          this._refocus();
          return true;
        }
        return false;
      }
    }, {
      key: "_handleDown",
      value: function _handleDown() {
        if (this._isValidatingDay) return true;
        if (this._rowsData && this._focusY < this._rowsData.length) {
          this._focusY++;
          this._updateScrollVertical();
          this._refocus();
          return true;
        }
        return true;
      }
    }, {
      key: "_handleLeft",
      value: function _handleLeft() {
        if (this._focusY === 0 && this._dayIndex > 0) {
          this._dayIndex--;
          this._centerDaySlider();
          this._refocus();
          return true;
        }
        return false;
      }
    }, {
      key: "_handleRight",
      value: function _handleRight() {
        if (this._focusY === 0 && this._dayButtons && this._dayIndex < this._dayButtons.length - 1) {
          this._dayIndex++;
          this._centerDaySlider();
          this._refocus();
          return true;
        }
        return false;
      }
    }, {
      key: "_updateScrollVertical",
      value: function _updateScrollVertical() {
        var rowIndex = Math.max(0, this._focusY - 1);
        var viewportH = 844;
        var totalH = this._rowsData.length * ROW_STRIDE - 22;
        var targetY = 4;
        if (this._focusY > 0 && totalH > viewportH) {
          var rawY = -(rowIndex * ROW_STRIDE) + 4;
          var minY = viewportH - totalH - 12;
          targetY = Math.max(minY, Math.min(4, rawY));
        }
        this.tag('EpgContainerBounds.Slider').y = targetY;
        if (!this._rowsData || this._rowsData.length === 0) return;
        var topVisibleCoord = Math.max(0, -targetY);
        var bottomVisibleCoord = topVisibleCoord + viewportH;
        var startIdx = Math.max(0, Math.floor(topVisibleCoord / ROW_STRIDE) - 1);
        var endIdx = Math.min(this._rowsData.length - 1, Math.ceil(bottomVisibleCoord / ROW_STRIDE) + 1);
        this._rowsComponents.forEach(function (row) {
          if (row._currentDataIdx !== -1 && (row._currentDataIdx < startIdx || row._currentDataIdx > endIdx)) {
            row.alpha = 0;
            row._currentDataIdx = -1;
            row.y = -9999;
          }
        });
        for (var i = startIdx; i <= endIdx; i++) {
          var data = this._rowsData[i];
          var poolIndex = i % this._poolSize;
          var row = this._rowsComponents[poolIndex];
          if (row._currentDataIdx !== i) {
            row.patch({
              y: i * ROW_STRIDE,
              alpha: 1,
              item: {
                row: data,
                navigateYouTube: this._navigateYouTube,
                toggleInfo: this._toggleInfo
              }
            });
            row._currentDataIdx = i;
          }
        }
      }
    }, {
      key: "_getFocused",
      value: function _getFocused() {
        if (this._focusY === 0 || this._isValidatingDay) {
          return this._dayButtons && this._dayButtons[this._dayIndex] || this;
        }
        if (this._rowsData && this._rowsData.length > 0) {
          var dataIdx = this._focusY - 1;
          var poolIndex = dataIdx % this._poolSize;
          return this._rowsComponents[poolIndex];
        }
        return this;
      }
    }], [{
      key: "_template",
      value: function _template() {
        return {
          w: 1920,
          h: 936,
          alpha: 1,
          DaysRailBounds: {
            x: SPACING.SAFE_X,
            y: 10,
            w: 1920 - SPACING.SAFE_X * 2,
            h: 66,
            clipping: true,
            Slider: {
              x: 0,
              y: 6,
              Items: {}
            }
          },
          StateMsg: {
            alpha: 0,
            mount: 0.5,
            x: 960,
            y: 460,
            text: {
              text: 'No hay transmisiones programadas para este día.',
              fontSize: 32,
              fontFace: TYPOGRAPHY.FONT_FAMILY,
              textColor: COLORS.TEXT_GRAY
            }
          },
          EpgContainerBounds: {
            x: 0,
            y: 88,
            w: 1920,
            h: 844,
            clipping: true,
            Slider: {
              x: 0,
              y: 4,
              Items: {}
            }
          }
        };
      }
    }]);
  }(Lightning$1.Component);

  var W = COMPONENT_SIZE.CARD_WIDTH;
  var H = COMPONENT_SIZE.CARD_HEIGHT;
  var BORDER$1 = 4;
  var ChannelCard = /*#__PURE__*/function (_Lightning$Component) {
    function ChannelCard() {
      _classCallCheck(this, ChannelCard);
      return _callSuper(this, ChannelCard, arguments);
    }
    _inherits(ChannelCard, _Lightning$Component);
    return _createClass(ChannelCard, [{
      key: "_init",
      value: function _init() {
        var _this = this;
        this.tag('Body.MetaStrip.Logo').on('txLoaded', function () {
          _this.tag('Body.MetaStrip.Logo').alpha = 1;
        });
        this.tag('Body.MetaStrip.Logo').on('txError', function () {
          _this.tag('Body.MetaStrip.Logo').alpha = 0;
        });
      }
    }, {
      key: "item",
      get: function get() {
        return this._item;
      },
      set: function set(data) {
        this._item = data;
        this._updateLayout();
      }
    }, {
      key: "_updateLayout",
      value: function _updateLayout() {
        if (!this._item || !this._item.channel) return;
        var _this$_item = this._item,
          channel = _this$_item.channel,
          isLiveGroup = _this$_item.isLiveGroup;
        var activeVideos = isLiveGroup ? channel.ActiveList || Object.values(channel.Actives || {}) : [];
        this._activeVideos = activeVideos;
        var mainActive = activeVideos.length > 0 ? activeVideos[0] : null;
        var isLiveCard = Boolean(isLiveGroup && mainActive);

        // En Vivo: miniatura 16:9 de la transmisión. On Demand: SIEMPRE el logo del canal centrado.
        var rawThumb = isLiveCard ? mainActive.ThumbnailUrl || channel.ChannelImgUrl || '' : channel.ChannelImgUrl || '';
        this.tag('Body.Thumb').item = {
          imageUrl: rawThumb,
          isLogoMode: !isLiveCard,
          cacheKey: isLiveCard ? channel.LastActivityAt || 'live' : '',
          altText: mainActive ? mainActive.Title : channel.ChannelName,
          fallbackText: channel.ChannelName,
          isLive: Boolean(isLiveCard && mainActive.Live !== false),
          isPremiere: Boolean(mainActive && mainActive.IsPremiere)
        };
        if (isLiveCard && activeVideos.length > 1) {
          var text = "".concat(activeVideos.length, " EN VIVO");
          var w = text.length * 8 + 22;
          this.tag('Body.MultiStreamBadge').patch({
            alpha: 1,
            w: w,
            Label: {
              x: w / 2,
              text: {
                text: text
              }
            }
          });
        } else {
          this.tag('Body.MultiStreamBadge').alpha = 0;
        }

        // Solo cargamos el mini-avatar inferior en las tarjetas En Vivo (en On Demand ya se ve grande arriba)
        var showMiniLogo = Boolean(isLiveCard && channel.ChannelImgUrl);
        if (showMiniLogo) {
          var logoUrl = getOptimizedImageUrl(channel.ChannelImgUrl, 56, '', 65);
          if (this._lastLogoUrl !== logoUrl) {
            this._lastLogoUrl = logoUrl;
            this.tag('Body.MetaStrip.Logo').alpha = 0.001;
            this.tag('Body.MetaStrip.Logo').src = logoUrl;
          }
          this.tag('Body.MetaStrip.ChannelTitle').x = 52;
          this.tag('Body.MetaStrip.Subtitle').x = 52;
          this.tag('Body.MetaStrip.ChannelTitle').text.wordWrapWidth = 276;
          this.tag('Body.MetaStrip.Subtitle').text.wordWrapWidth = 276;
        } else {
          this._lastLogoUrl = '';
          this.tag('Body.MetaStrip.Logo').alpha = 0;
          this.tag('Body.MetaStrip.ChannelTitle').x = 14;
          this.tag('Body.MetaStrip.Subtitle').x = 14;
          this.tag('Body.MetaStrip.ChannelTitle').text.wordWrapWidth = 312;
          this.tag('Body.MetaStrip.Subtitle').text.wordWrapWidth = 312;
        }
        this.tag('Body.MetaStrip.ChannelTitle').text.text = channel.ChannelName || '';
        if (isLiveCard) {
          this.tag('Body.MetaStrip.Subtitle').text.text = mainActive.Title || 'En vivo ahora';
        } else {
          this.tag('Body.MetaStrip.Subtitle').text.text = channel.ChannelCity ? "\uD83D\uDCCD ".concat(channel.ChannelCity) : 'Ver transmisiones';
        }
      }
    }, {
      key: "_focus",
      value: function _focus() {
        this.patch({
          zIndex: 10,
          FocusRing: {
            alpha: 1
          },
          Body: {
            MetaStrip: {
              color: COLORS.BG_ELEVATED,
              Subtitle: {
                text: {
                  textColor: COLORS.TEXT_LIGHT
                }
              }
            }
          }
        });
        if (this._item && this._item.channel) {
          this.fireAncestors('$onChannelFocused', this._item.channel);
        }
      }
    }, {
      key: "_unfocus",
      value: function _unfocus() {
        this.patch({
          zIndex: 1,
          FocusRing: {
            alpha: 0
          },
          Body: {
            MetaStrip: {
              color: COLORS.BG_CARD,
              Subtitle: {
                text: {
                  textColor: COLORS.TEXT_GRAY
                }
              }
            }
          }
        });
      }
    }, {
      key: "_handleEnter",
      value: function _handleEnter() {
        if (!this._item) return true;
        var _this$_item2 = this._item,
          channel = _this$_item2.channel,
          isLiveGroup = _this$_item2.isLiveGroup,
          abrirCanal = _this$_item2.abrirCanal;
        if (isLiveGroup) {
          if (this._activeVideos && this._activeVideos.length > 1) {
            this.fireAncestors('$onSelectStream', {
              channel: channel,
              activeVideos: this._activeVideos
            });
          } else if (abrirCanal) {
            abrirCanal(channel);
          }
        } else if (channel) {
          this.fireAncestors('$onOpenOnDemandModal', channel);
        }
        return true;
      }
    }], [{
      key: "_template",
      value: function _template() {
        return {
          w: W,
          h: H,
          Body: {
            w: W,
            h: H,
            rect: true,
            color: COLORS.BG_DARK,
            clipping: true,
            Thumb: {
              x: 0,
              y: 0,
              w: W,
              h: 191,
              type: VideoCard
            },
            MultiStreamBadge: {
              alpha: 0,
              x: 10,
              y: 10,
              h: 24,
              w: 108,
              rect: true,
              color: 0xd90a0a0c,
              Label: {
                mount: 0.5,
                x: 54,
                y: 13,
                text: {
                  text: '',
                  fontSize: 13,
                  fontStyle: 'bold',
                  fontFace: TYPOGRAPHY.FONT_FAMILY,
                  textColor: COLORS.TEXT_WHITE
                }
              }
            },
            MetaStrip: {
              x: 0,
              y: 191,
              w: W,
              h: 57,
              rect: true,
              color: COLORS.BG_CARD,
              Logo: {
                x: 12,
                y: 13,
                w: 31,
                h: 31,
                alpha: 0
              },
              ChannelTitle: {
                x: 52,
                y: 7,
                text: {
                  text: '',
                  fontSize: 19,
                  fontStyle: 'bold',
                  fontFace: TYPOGRAPHY.FONT_FAMILY,
                  textColor: COLORS.TEXT_WHITE,
                  maxLines: 1,
                  wordWrapWidth: 276,
                  textOverflow: 'ellipsis'
                }
              },
              Subtitle: {
                x: 52,
                y: 31,
                text: {
                  text: '',
                  fontSize: 16,
                  fontFace: TYPOGRAPHY.FONT_FAMILY,
                  textColor: COLORS.TEXT_GRAY,
                  maxLines: 1,
                  wordWrapWidth: 276,
                  textOverflow: 'ellipsis'
                }
              }
            }
          },
          // Marco de foco con 4 rectángulos nativos (cero costo de fragment shaders en Smart TV)
          FocusRing: {
            alpha: 0,
            Top: {
              x: -BORDER$1,
              y: -BORDER$1,
              w: W + BORDER$1 * 2,
              h: BORDER$1,
              rect: true,
              color: COLORS.FOCUS_WHITE
            },
            Bottom: {
              x: -BORDER$1,
              y: H,
              w: W + BORDER$1 * 2,
              h: BORDER$1,
              rect: true,
              color: COLORS.FOCUS_WHITE
            },
            Left: {
              x: -BORDER$1,
              y: 0,
              w: BORDER$1,
              h: H,
              rect: true,
              color: COLORS.FOCUS_WHITE
            },
            Right: {
              x: W,
              y: 0,
              w: BORDER$1,
              h: H,
              rect: true,
              color: COLORS.FOCUS_WHITE
            }
          }
        };
      }
    }]);
  }(Lightning$1.Component);

  var CARD_STEP$1 = COMPONENT_SIZE.CARD_WIDTH + SPACING.GAP_LARGE; // 340 + 24 = 364px
  var ChannelCategoryRow = /*#__PURE__*/function (_Lightning$Component) {
    function ChannelCategoryRow() {
      _classCallCheck(this, ChannelCategoryRow);
      return _callSuper(this, ChannelCategoryRow, arguments);
    }
    _inherits(ChannelCategoryRow, _Lightning$Component);
    return _createClass(ChannelCategoryRow, [{
      key: "_init",
      value: function _init() {
        this._index = 0;
        this._poolSize = 10;
        var items = [];
        for (var i = 0; i < this._poolSize; i++) {
          items.push({
            type: ChannelCard,
            alpha: 0,
            x: -9999
          });
        }
        this.tag('Slider.Items').children = items;
        this._cardsPool = this.tag('Slider.Items').children;
      }
    }, {
      key: "category",
      set: function set(data) {
        var title = data.title,
          channels = data.channels,
          toggleInfo = data.toggleInfo,
          abrirCanal = data.abrirCanal,
          abrirCanalOnStreams = data.abrirCanalOnStreams,
          abrirCanalOnDemand = data.abrirCanalOnDemand,
          navigateYouTube = data.navigateYouTube;
        if (!channels || channels.length === 0) {
          this.alpha = 0;
          this._channelData = [];
          return;
        }
        this.alpha = 1;
        this._isLiveGroup = title === 'AHORA' || title === 'EN VIVO AHORA';
        var displayTitle = this._isLiveGroup ? 'En Vivo Ahora' : 'Canales On Demand';
        this.tag('Title').text.text = "".concat(displayTitle, "  (").concat(channels.length, ")");
        this._callbacks = {
          toggleInfo: toggleInfo,
          abrirCanal: abrirCanal,
          abrirCanalOnStreams: abrirCanalOnStreams,
          abrirCanalOnDemand: abrirCanalOnDemand,
          navigateYouTube: navigateYouTube
        };
        var currentFocusedName = null;
        if (this._channelData && this._channelData[this._index]) {
          currentFocusedName = this._channelData[this._index].channel.ChannelName;
        }
        this._channelData = channels.map(function (channel, i) {
          return {
            channel: channel,
            x: i * CARD_STEP$1,
            index: i
          };
        });
        if (currentFocusedName) {
          var nextIdx = this._channelData.findIndex(function (d) {
            return d.channel.ChannelName === currentFocusedName;
          });
          this._index = nextIdx !== -1 ? nextIdx : 0;
        } else if (this._index >= this._channelData.length) {
          this._index = 0;
        }
        this._cardsPool.forEach(function (card) {
          card._currentDataIdx = -1;
          card.alpha = 0;
          card.x = -9999;
        });
        this._updateScroll(true);
      }
    }, {
      key: "getFocusedChannel",
      value: function getFocusedChannel() {
        if (!this._channelData || this._channelData.length === 0) return null;
        var entry = this._channelData[this._index];
        return entry ? entry.channel : null;
      }
    }, {
      key: "_focus",
      value: function _focus() {
        this.tag('Title').text.textColor = COLORS.TEXT_WHITE;
        this.tag('AccentTick').alpha = 1;
      }
    }, {
      key: "_unfocus",
      value: function _unfocus() {
        this.tag('Title').text.textColor = COLORS.TEXT_GRAY;
        this.tag('AccentTick').alpha = 0.45;
      }
    }, {
      key: "_handleLeft",
      value: function _handleLeft() {
        if (this._index > 0) {
          this._index--;
          this._updateScroll(false);
          this._refocus();
          return true;
        }
        return false;
      }
    }, {
      key: "_handleRight",
      value: function _handleRight() {
        if (this._channelData && this._index < this._channelData.length - 1) {
          this._index++;
          this._updateScroll(false);
          this._refocus();
          return true;
        }
        return false;
      }
    }, {
      key: "_updateScroll",
      value: function _updateScroll() {
        if (!this._channelData || this._channelData.length === 0) return;
        var totalContentWidth = this._channelData.length * CARD_STEP$1 - SPACING.GAP_LARGE + SPACING.SAFE_X * 2;
        var visibleTrackWidth = 1920 - SPACING.SAFE_X;
        var targetX = SPACING.SAFE_X - this._index * CARD_STEP$1;
        if (totalContentWidth > 1920) {
          var minX = visibleTrackWidth - (this._channelData.length * CARD_STEP$1 - SPACING.GAP_LARGE);
          targetX = Math.max(minX, Math.min(SPACING.SAFE_X, targetX));
        } else {
          targetX = SPACING.SAFE_X;
        }

        // Desplazamiento directo sin interpolación pesada para respuesta instantánea en Smart TV
        this.tag('Slider').x = targetX;

        // Ventana de virtualización basada en la posición real targetX del Slider
        var leftVisibleCoord = Math.max(0, SPACING.SAFE_X - targetX);
        var rightVisibleCoord = leftVisibleCoord + (1920 - SPACING.SAFE_X);
        var startIdx = Math.max(0, Math.floor(leftVisibleCoord / CARD_STEP$1) - 1);
        var endIdx = Math.min(this._channelData.length - 1, Math.ceil(rightVisibleCoord / CARD_STEP$1) + 1);
        this._cardsPool.forEach(function (card) {
          if (card._currentDataIdx !== -1 && (card._currentDataIdx < startIdx || card._currentDataIdx > endIdx)) {
            card.alpha = 0;
            card._currentDataIdx = -1;
            card.x = -9999;
          }
        });
        for (var i = startIdx; i <= endIdx; i++) {
          var data = this._channelData[i];
          var poolIndex = i % this._poolSize;
          var card = this._cardsPool[poolIndex];
          if (card._currentDataIdx !== i) {
            card.patch({
              x: data.x,
              alpha: 1,
              item: _objectSpread2({
                channel: data.channel,
                isLiveGroup: this._isLiveGroup
              }, this._callbacks)
            });
            card._currentDataIdx = i;
          }
        }
      }
    }, {
      key: "_getFocused",
      value: function _getFocused() {
        if (!this._channelData || this._channelData.length === 0) return this;
        var poolIndex = this._index % this._poolSize;
        return this._cardsPool[poolIndex];
      }
    }], [{
      key: "_template",
      value: function _template() {
        return {
          w: 1920,
          h: 304,
          alpha: 1,
          AccentTick: {
            x: SPACING.SAFE_X,
            y: 5,
            w: 5,
            h: 24,
            rect: true,
            color: COLORS.NETFLIX_RED,
            alpha: 0.7
          },
          Title: {
            x: SPACING.SAFE_X + 14,
            y: 0,
            text: {
              text: '',
              fontSize: 26,
              fontStyle: 'bold',
              fontFace: TYPOGRAPHY.FONT_FAMILY,
              textColor: COLORS.TEXT_LIGHT
            }
          },
          Slider: {
            x: SPACING.SAFE_X,
            y: 44,
            Items: {}
          }
        };
      }
    }]);
  }(Lightning$1.Component);

  var SearchModal = /*#__PURE__*/function (_Lightning$Component) {
    function SearchModal() {
      _classCallCheck(this, SearchModal);
      return _callSuper(this, SearchModal, arguments);
    }
    _inherits(SearchModal, _Lightning$Component);
    return _createClass(SearchModal, [{
      key: "_construct",
      value: function _construct() {
        this._searchText = '';
        this._onSearch = null;
        this._rowIndex = 0;
        this._colIndex = 0;
        this._prevFlatIndex = -1;
        this._keyboardLayout = [['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'], ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Ñ'], ['Z', 'X', 'C', 'V', 'B', 'N', 'M', '1', '2', '3'], ['4', '5', '6', '7', '8', '9', '0', '-', '_'], ['ESPACIO', 'BORRAR', 'LIMPIAR', 'BUSCAR', 'CANCELAR']];
        this._keysGrid = [];
      }
    }, {
      key: "_init",
      value: function _init() {
        this._buildKeyboard();
      }
    }, {
      key: "config",
      set: function set(data) {
        this._onSearch = data.onSearch;
        this._searchText = data.searchText || '';
        this._updateDisplay();
        this._rowIndex = 0;
        this._colIndex = 0;
        this._updateKeyboardFocus();
      }
    }, {
      key: "_updateDisplay",
      value: function _updateDisplay() {
        var input = this.tag('Container.InputBox.InputText');
        if (this._searchText) {
          input.text.text = "".concat(this._searchText, "|");
          input.text.textColor = COLORS.TEXT_WHITE;
        } else {
          input.text.text = 'Escribí el nombre del canal...';
          input.text.textColor = COLORS.TEXT_MUTED;
        }
      }
    }, {
      key: "_buildKeyboard",
      value: function _buildKeyboard() {
        var _this = this;
        var keyboard = this.tag('Container.Keyboard');
        var gap = 12;
        var areaW = 1084;
        var yPos = 0;
        var keysList = [];
        this._keysGrid = [];
        this._keyboardLayout.forEach(function (row) {
          var rowNodes = [];
          var rowWidth = row.reduce(function (acc, key) {
            return acc + _this._getKeyWidth(key) + gap;
          }, 0) - gap;
          var xPos = Math.round((areaW - rowWidth) / 2);
          row.forEach(function (key) {
            var bw = _this._getKeyWidth(key);
            var isPrimaryAction = key === 'BUSCAR';
            keysList.push({
              x: xPos,
              y: yPos,
              w: bw,
              h: 62,
              rect: true,
              color: isPrimaryAction ? COLORS.NETFLIX_RED : COLORS.BG_PANEL,
              _baseColor: isPrimaryAction ? COLORS.NETFLIX_RED : COLORS.BG_PANEL,
              shader: {
                type: Lightning$1.shaders.RoundedRectangle,
                radius: BORDER_RADIUS.MEDIUM
              },
              Label: {
                x: bw / 2,
                y: 32,
                mount: 0.5,
                text: {
                  text: key,
                  fontSize: key.length > 1 ? 20 : 24,
                  fontStyle: 'bold',
                  fontFace: TYPOGRAPHY.FONT_FAMILY,
                  textColor: COLORS.TEXT_WHITE
                }
              }
            });
            rowNodes.push({
              key: key,
              index: keysList.length - 1
            });
            xPos += bw + gap;
          });
          _this._keysGrid.push(rowNodes);
          yPos += 62 + gap;
        });
        keyboard.children = keysList;
      }
    }, {
      key: "_getKeyWidth",
      value: function _getKeyWidth(key) {
        if (key === 'ESPACIO') return 210;
        if (key === 'BUSCAR') return 200;
        if (key === 'BORRAR' || key === 'LIMPIAR' || key === 'CANCELAR') return 180;
        return 76;
      }

      /**
       * Actualización O(1) de foco: solo modifica la tecla anterior y la nueva (2 patches en vez de 45)
       */
    }, {
      key: "_updateKeyboardFocus",
      value: function _updateKeyboardFocus() {
        var children = this.tag('Container.Keyboard').children;
        if (!children || children.length === 0) return;
        if (this._prevFlatIndex >= 0 && children[this._prevFlatIndex]) {
          var prevBtn = children[this._prevFlatIndex];
          prevBtn.patch({
            color: prevBtn._baseColor || COLORS.BG_PANEL,
            Label: {
              text: {
                textColor: COLORS.TEXT_WHITE
              }
            }
          });
        }
        var flatIndex = this._keysGrid[this._rowIndex][this._colIndex].index;
        var btn = children[flatIndex];
        if (btn) {
          btn.patch({
            color: COLORS.FOCUS_WHITE,
            Label: {
              text: {
                textColor: COLORS.BG_BLACK
              }
            }
          });
          this._prevFlatIndex = flatIndex;
        }
      }
    }, {
      key: "_handleUp",
      value: function _handleUp() {
        if (this._rowIndex > 0) {
          var prevRatio = this._colIndex / Math.max(1, this._keysGrid[this._rowIndex].length - 1);
          this._rowIndex--;
          var targetMax = this._keysGrid[this._rowIndex].length - 1;
          this._colIndex = Math.min(targetMax, Math.round(prevRatio * targetMax));
          this._updateKeyboardFocus();
        }
        return true;
      }
    }, {
      key: "_handleDown",
      value: function _handleDown() {
        if (this._rowIndex < this._keysGrid.length - 1) {
          var prevRatio = this._colIndex / Math.max(1, this._keysGrid[this._rowIndex].length - 1);
          this._rowIndex++;
          var targetMax = this._keysGrid[this._rowIndex].length - 1;
          this._colIndex = Math.min(targetMax, Math.round(prevRatio * targetMax));
          this._updateKeyboardFocus();
        }
        return true;
      }
    }, {
      key: "_handleLeft",
      value: function _handleLeft() {
        if (this._colIndex > 0) {
          this._colIndex--;
          this._updateKeyboardFocus();
        }
        return true;
      }
    }, {
      key: "_handleRight",
      value: function _handleRight() {
        if (this._colIndex < this._keysGrid[this._rowIndex].length - 1) {
          this._colIndex++;
          this._updateKeyboardFocus();
        }
        return true;
      }
    }, {
      key: "_handleEnter",
      value: function _handleEnter() {
        var key = this._keysGrid[this._rowIndex][this._colIndex].key;
        if (key === 'ESPACIO') {
          this._searchText += ' ';
        } else if (key === 'BORRAR') {
          if (this._searchText.length > 0) {
            this._searchText = this._searchText.slice(0, -1);
          }
        } else if (key === 'LIMPIAR') {
          this._searchText = '';
          if (this._onSearch) this._onSearch('');
          this.fireAncestors('$closeSearchModal');
          return true;
        } else if (key === 'CANCELAR') {
          this.fireAncestors('$closeSearchModal');
          return true;
        } else if (key === 'BUSCAR') {
          if (this._onSearch) this._onSearch(this._searchText.trim());
          this.fireAncestors('$closeSearchModal');
          return true;
        } else {
          this._searchText += key.toLowerCase();
        }
        this._updateDisplay();
        return true;
      }
    }, {
      key: "_handleKey",
      value: function _handleKey(e) {
        if (!e || !e.key) return false;
        if (e.key === 'Backspace') {
          this._searchText = this._searchText.slice(0, -1);
          this._updateDisplay();
          return true;
        }
        if (e.key.length === 1 && /^[a-zA-Z0-9ñÑ _-]$/.test(e.key)) {
          this._searchText += e.key.toLowerCase();
          this._updateDisplay();
          return true;
        }
        return false;
      }
    }, {
      key: "_handleBack",
      value: function _handleBack() {
        this.fireAncestors('$closeSearchModal');
        return true;
      }
    }], [{
      key: "_template",
      value: function _template() {
        return {
          w: 1920,
          h: 1080,
          Background: {
            w: 1920,
            h: 1080,
            rect: true,
            color: 0xd908080a
          },
          Container: {
            x: 960,
            y: 540,
            mount: 0.5,
            w: 1180,
            h: 640,
            rect: true,
            color: COLORS.BG_DARK,
            shader: {
              type: Lightning$1.shaders.RoundedRectangle,
              radius: BORDER_RADIUS.LARGE,
              stroke: 2,
              strokeColor: COLORS.BORDER_LIGHT
            },
            AccentBar: {
              x: 48,
              y: 36,
              w: 6,
              h: 34,
              rect: true,
              color: COLORS.NETFLIX_RED
            },
            Title: {
              x: 68,
              y: 32,
              text: {
                text: 'Buscar canal',
                fontSize: 32,
                fontStyle: 'bold',
                fontFace: TYPOGRAPHY.FONT_FAMILY,
                textColor: COLORS.TEXT_WHITE
              }
            },
            InputBox: {
              x: 48,
              y: 92,
              w: 1084,
              h: 68,
              rect: true,
              color: COLORS.BG_BLACK,
              shader: {
                type: Lightning$1.shaders.RoundedRectangle,
                radius: BORDER_RADIUS.MEDIUM,
                stroke: 2,
                strokeColor: COLORS.NETFLIX_RED
              },
              InputText: {
                x: 24,
                mountY: 0.5,
                y: 35,
                text: {
                  text: '',
                  fontSize: 28,
                  fontFace: TYPOGRAPHY.FONT_FAMILY,
                  textColor: COLORS.TEXT_WHITE
                }
              }
            },
            Keyboard: {
              x: 48,
              y: 190
            },
            Hint: {
              x: 590,
              y: 594,
              mountX: 0.5,
              text: {
                text: 'OK  Escribir / Ejecutar     •     ↩ ATRÁS  Cerrar',
                fontSize: 17,
                fontFace: TYPOGRAPHY.FONT_FAMILY,
                textColor: COLORS.TEXT_MUTED
              }
            }
          }
        };
      }
    }]);
  }(Lightning$1.Component);

  var ITEM_H = 58;
  var POOL_SIZE$1 = 12;
  var VISIBLE_COUNT = 10;
  var SelectItem = /*#__PURE__*/function (_Lightning$Component) {
    function SelectItem() {
      _classCallCheck(this, SelectItem);
      return _callSuper(this, SelectItem, arguments);
    }
    _inherits(SelectItem, _Lightning$Component);
    return _createClass(SelectItem, [{
      key: "item",
      set: function set(v) {
        this._value = v.value;
        this._isCurrent = Boolean(v.isCurrent);
        this.tag('Label').text.text = this._isCurrent ? "\u2713  ".concat(v.label) : v.label;
        this._syncVisual();
      }
    }, {
      key: "_syncVisual",
      value: function _syncVisual() {
        if (this.hasFocus()) {
          this.patch({
            color: COLORS.FOCUS_WHITE,
            Label: {
              text: {
                textColor: COLORS.BG_BLACK,
                fontStyle: 'bold'
              }
            }
          });
        } else if (this._isCurrent) {
          this.patch({
            color: 0xff2c1215,
            Label: {
              text: {
                textColor: COLORS.TEXT_WHITE,
                fontStyle: 'bold'
              }
            }
          });
        } else {
          this.patch({
            color: COLORS.TRANSPARENT,
            Label: {
              text: {
                textColor: COLORS.TEXT_LIGHT,
                fontStyle: 'normal'
              }
            }
          });
        }
      }
    }, {
      key: "_focus",
      value: function _focus() {
        this._syncVisual();
      }
    }, {
      key: "_unfocus",
      value: function _unfocus() {
        this._syncVisual();
      }
    }, {
      key: "_handleEnter",
      value: function _handleEnter() {
        this.fireAncestors('$onOptionSelected', this._value);
        return true;
      }
    }], [{
      key: "_template",
      value: function _template() {
        return {
          w: 680,
          h: 52,
          rect: true,
          color: COLORS.TRANSPARENT,
          shader: {
            type: Lightning$1.shaders.RoundedRectangle,
            radius: BORDER_RADIUS.MEDIUM
          },
          Label: {
            x: 24,
            mountY: 0.5,
            y: 27,
            text: {
              text: '',
              fontSize: TYPOGRAPHY.FONT_SIZE_NORMAL,
              fontFace: TYPOGRAPHY.FONT_FAMILY,
              textColor: COLORS.TEXT_LIGHT,
              wordWrapWidth: 632,
              maxLines: 1,
              textOverflow: 'ellipsis'
            }
          }
        };
      }
    }]);
  }(Lightning$1.Component);
  var SelectModal = /*#__PURE__*/function (_Lightning$Component2) {
    function SelectModal() {
      _classCallCheck(this, SelectModal);
      return _callSuper(this, SelectModal, arguments);
    }
    _inherits(SelectModal, _Lightning$Component2);
    return _createClass(SelectModal, [{
      key: "_construct",
      value: function _construct() {
        this._index = 0;
        this._optionsData = [];
        this._onSelect = null;
        this._pool = null;
      }
    }, {
      key: "_init",
      value: function _init() {
        var nodes = [];
        for (var i = 0; i < POOL_SIZE$1; i++) {
          nodes.push({
            type: SelectItem,
            alpha: 0,
            y: -9999
          });
        }
        this.tag('Container.ListBounds.Slider.Items').children = nodes;
        this._pool = this.tag('Container.ListBounds.Slider.Items').children;
      }
    }, {
      key: "config",
      set: function set(data) {
        this._onSelect = data.onSelect;
        var selectedValue = data.selectedValue !== undefined ? data.selectedValue : null;
        this.tag('Container.Title').text.text = data.title || 'Seleccionar';
        this._optionsData = (data.options || []).map(function (opt) {
          return _objectSpread2(_objectSpread2({}, opt), {}, {
            isCurrent: selectedValue !== null && opt.value === selectedValue
          });
        });
        var activeIdx = this._optionsData.findIndex(function (o) {
          return o.isCurrent;
        });
        this._index = activeIdx !== -1 ? activeIdx : 0;
        this._pool.forEach(function (node) {
          node._currentDataIdx = -1;
          node.alpha = 0;
          node.y = -9999;
        });
        this._updateScroll(true);
      }
    }, {
      key: "_handleUp",
      value: function _handleUp() {
        if (this._index > 0) {
          this._index--;
          this._updateScroll(false);
          this._refocus();
        }
        return true;
      }
    }, {
      key: "_handleDown",
      value: function _handleDown() {
        if (this._index < this._optionsData.length - 1) {
          this._index++;
          this._updateScroll(false);
          this._refocus();
        }
        return true;
      }
    }, {
      key: "_handleBack",
      value: function _handleBack() {
        this.fireAncestors('$closeSelectModal');
        return true;
      }
    }, {
      key: "_updateScroll",
      value: function _updateScroll() {
        var instant = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
        var total = this._optionsData.length;
        this.tag('Container.Counter').text.text = total > 0 ? "".concat(this._index + 1, " / ").concat(total) : '';
        if (total === 0) return;
        var maxScrollIdx = Math.max(0, total - VISIBLE_COUNT);
        var topIdx = Math.max(0, Math.min(maxScrollIdx, this._index - 4));
        var targetY = -(topIdx * ITEM_H);
        if (instant) {
          this.tag('Container.ListBounds.Slider').y = targetY;
        } else {
          this.tag('Container.ListBounds.Slider').patch({
            smooth: {
              y: [targetY, {
                duration: 0.12
              }]
            }
          });
        }
        var startIdx = Math.max(0, topIdx - 1);
        var endIdx = Math.min(total - 1, topIdx + VISIBLE_COUNT);
        this._pool.forEach(function (node) {
          if (node._currentDataIdx !== -1 && (node._currentDataIdx < startIdx || node._currentDataIdx > endIdx)) {
            node.alpha = 0;
            node._currentDataIdx = -1;
            node.y = -9999;
          }
        });
        for (var i = startIdx; i <= endIdx; i++) {
          var poolIdx = i % POOL_SIZE$1;
          var node = this._pool[poolIdx];
          if (node._currentDataIdx !== i) {
            node.patch({
              y: i * ITEM_H,
              alpha: 1,
              item: this._optionsData[i]
            });
            node._currentDataIdx = i;
          }
        }
      }
    }, {
      key: "_getFocused",
      value: function _getFocused() {
        if (!this._optionsData || this._optionsData.length === 0) return this;
        var poolIdx = this._index % POOL_SIZE$1;
        return this._pool[poolIdx] || this;
      }
    }, {
      key: "$onOptionSelected",
      value: function $onOptionSelected(value) {
        if (this._onSelect) this._onSelect(value);
      }
    }], [{
      key: "_template",
      value: function _template() {
        return {
          w: 1920,
          h: 1080,
          Background: {
            w: 1920,
            h: 1080,
            rect: true,
            color: 0xd908080a
          },
          Container: {
            x: 960,
            y: 540,
            mount: 0.5,
            w: 760,
            h: 760,
            rect: true,
            color: COLORS.BG_DARK,
            shader: {
              type: Lightning$1.shaders.RoundedRectangle,
              radius: BORDER_RADIUS.LARGE,
              stroke: 2,
              strokeColor: COLORS.BORDER_LIGHT
            },
            AccentLine: {
              x: 40,
              y: 34,
              w: 6,
              h: 34,
              rect: true,
              color: COLORS.NETFLIX_RED
            },
            Title: {
              x: 60,
              y: 30,
              text: {
                text: 'Seleccionar',
                fontSize: 32,
                fontStyle: 'bold',
                fontFace: TYPOGRAPHY.FONT_FAMILY,
                textColor: COLORS.TEXT_WHITE
              }
            },
            Counter: {
              x: 720,
              y: 38,
              mountX: 1,
              text: {
                text: '',
                fontSize: 18,
                fontFace: TYPOGRAPHY.FONT_FAMILY,
                textColor: COLORS.TEXT_GRAY
              }
            },
            ListBounds: {
              x: 40,
              y: 96,
              w: 680,
              h: VISIBLE_COUNT * ITEM_H,
              clipping: true,
              Slider: {
                y: 0,
                Items: {}
              }
            },
            FooterHint: {
              x: 380,
              y: 714,
              mountX: 0.5,
              text: {
                text: '▲ ▼  Desplazar     •     OK  Confirmar     •     ↩ ATRÁS  Cancelar',
                fontSize: 17,
                fontFace: TYPOGRAPHY.FONT_FAMILY,
                textColor: COLORS.TEXT_MUTED
              }
            }
          }
        };
      }
    }]);
  }(Lightning$1.Component);

  var CARD_W = 372;
  var CARD_H = 292;
  var THUMB_H = 209;
  var CARD_STEP = 396; // 372 + 24 gap
  var BORDER = 4;
  var POOL_SIZE = 8;
  var StreamOptionCard = /*#__PURE__*/function (_Lightning$Component) {
    function StreamOptionCard() {
      _classCallCheck(this, StreamOptionCard);
      return _callSuper(this, StreamOptionCard, arguments);
    }
    _inherits(StreamOptionCard, _Lightning$Component);
    return _createClass(StreamOptionCard, [{
      key: "item",
      set: function set(data) {
        this._item = data;
        if (!data || !data.video) return;
        var video = data.video,
          channel = data.channel;
        var isPremiere = Boolean(video.IsPremiere);
        var startStr = video.ActualStartTime || video.ScheduledStartTime || video.AddedAt || '';
        var formattedTime = formatTimeOnly(startStr);
        var timeText = formattedTime !== '--:--' ? "".concat(isPremiere ? '★' : '●', " ").concat(formattedTime) : isPremiere ? '★ ESTRENO' : '● EN VIVO';
        var badgeW = Math.max(76, Math.round(timeText.length * 9.5) + 22);
        this.tag('CardBody.TimeBadge').patch({
          w: badgeW,
          color: isPremiere ? COLORS.PREMIERE_BADGE : COLORS.NETFLIX_RED,
          Label: {
            text: {
              text: timeText
            }
          }
        });
        var hasStreamThumb = Boolean(video.ThumbnailUrl);
        var rawThumb = video.ThumbnailUrl || channel && channel.ChannelImgUrl || '';
        this.tag('CardBody.Thumb').item = {
          imageUrl: rawThumb,
          isLogoMode: !hasStreamThumb,
          cacheKey: channel && channel.LastActivityAt || 'live',
          altText: video.Title || channel && channel.ChannelName || '',
          fallbackText: channel && channel.ChannelName || 'TV',
          isLive: true,
          isPremiere: isPremiere
        };
        this.tag('CardBody.MetaArea.Title').text.text = video.Title || channel && channel.ChannelName || 'Transmisión en vivo';
      }
    }, {
      key: "_focus",
      value: function _focus() {
        this.patch({
          zIndex: 10,
          FocusRing: {
            alpha: 1
          },
          CardBody: {
            MetaArea: {
              color: COLORS.BG_ELEVATED,
              Title: {
                text: {
                  textColor: COLORS.TEXT_WHITE
                }
              }
            }
          }
        });
      }
    }, {
      key: "_unfocus",
      value: function _unfocus() {
        this.patch({
          zIndex: 1,
          FocusRing: {
            alpha: 0
          },
          CardBody: {
            MetaArea: {
              color: COLORS.BG_CARD,
              Title: {
                text: {
                  textColor: COLORS.TEXT_LIGHT
                }
              }
            }
          }
        });
      }
    }, {
      key: "_handleEnter",
      value: function _handleEnter() {
        if (this._item && this._item.video) {
          this.fireAncestors('$onStreamPicked', this._item.video);
        }
        return true;
      }
    }], [{
      key: "_template",
      value: function _template() {
        return {
          w: CARD_W,
          h: CARD_H,
          CardBody: {
            w: CARD_W,
            h: CARD_H,
            rect: true,
            color: COLORS.BG_DARK,
            clipping: true,
            Thumb: {
              x: 0,
              y: 0,
              w: CARD_W,
              h: THUMB_H,
              type: VideoCard
            },
            TimeBadge: {
              x: 10,
              y: 10,
              h: 26,
              w: 88,
              rect: true,
              color: COLORS.NETFLIX_RED,
              zIndex: 2,
              Label: {
                x: 10,
                mountY: 0.5,
                y: 14,
                text: {
                  text: '',
                  fontSize: 15,
                  fontStyle: 'bold',
                  fontFace: TYPOGRAPHY.FONT_FAMILY,
                  textColor: COLORS.TEXT_WHITE
                }
              }
            },
            MetaArea: {
              x: 0,
              y: THUMB_H,
              w: CARD_W,
              h: CARD_H - THUMB_H,
              rect: true,
              color: COLORS.BG_CARD,
              Title: {
                x: 14,
                y: 12,
                w: CARD_W - 28,
                text: {
                  text: '',
                  fontSize: 19,
                  fontStyle: 'bold',
                  fontFace: TYPOGRAPHY.FONT_FAMILY,
                  textColor: COLORS.TEXT_LIGHT,
                  maxLines: 2,
                  wordWrapWidth: CARD_W - 28,
                  lineHeight: 25,
                  textOverflow: 'ellipsis'
                }
              }
            }
          },
          FocusRing: {
            alpha: 0,
            Top: {
              x: -BORDER,
              y: -BORDER,
              w: CARD_W + BORDER * 2,
              h: BORDER,
              rect: true,
              color: COLORS.FOCUS_WHITE
            },
            Bottom: {
              x: -BORDER,
              y: CARD_H,
              w: CARD_W + BORDER * 2,
              h: BORDER,
              rect: true,
              color: COLORS.FOCUS_WHITE
            },
            Left: {
              x: -BORDER,
              y: 0,
              w: BORDER,
              h: CARD_H,
              rect: true,
              color: COLORS.FOCUS_WHITE
            },
            Right: {
              x: CARD_W,
              y: 0,
              w: BORDER,
              h: CARD_H,
              rect: true,
              color: COLORS.FOCUS_WHITE
            }
          }
        };
      }
    }]);
  }(Lightning$1.Component);
  var StreamPickerModal = /*#__PURE__*/function (_Lightning$Component2) {
    function StreamPickerModal() {
      _classCallCheck(this, StreamPickerModal);
      return _callSuper(this, StreamPickerModal, arguments);
    }
    _inherits(StreamPickerModal, _Lightning$Component2);
    return _createClass(StreamPickerModal, [{
      key: "_construct",
      value: function _construct() {
        this._index = 0;
        this._videos = [];
        this._channel = null;
        this._onSelect = null;
        this._pool = null;
      }
    }, {
      key: "_init",
      value: function _init() {
        var _this = this;
        var items = [];
        for (var i = 0; i < POOL_SIZE; i++) {
          items.push({
            type: StreamOptionCard,
            alpha: 0,
            x: -9999
          });
        }
        this.tag('Container.TrackBounds.Slider.Items').children = items;
        this._pool = this.tag('Container.TrackBounds.Slider.Items').children;
        this.tag('Container.Header.Logo').on('txLoaded', function () {
          _this.tag('Container.Header.Logo').alpha = 1;
        });
        this.tag('Container.Header.Logo').on('txError', function () {
          _this.tag('Container.Header.Logo').alpha = 0;
        });
      }
    }, {
      key: "config",
      set: function set(data) {
        if (!data) return;
        this._channel = data.channel || null;
        this._videos = data.activeVideos || [];
        this._onSelect = data.onSelect || null;
        this._index = 0;
        var chName = this._channel && this._channel.ChannelName || 'Canal';
        this.tag('Container.Header.Title').text.text = "".concat(chName, "  \u2014  Eleg\xED qu\xE9 transmisi\xF3n ver");
        var logoSrc = this._channel && this._channel.ChannelImgUrl ? getOptimizedImageUrl(this._channel.ChannelImgUrl, 80, '', 65) : '';
        if (logoSrc) {
          this.tag('Container.Header.Logo').alpha = 0.001;
          this.tag('Container.Header.Logo').src = logoSrc;
          this.tag('Container.Header.Eyebrow').x = 68;
          this.tag('Container.Header.Title').x = 68;
        } else {
          this.tag('Container.Header.Logo').alpha = 0;
          this.tag('Container.Header.Eyebrow').x = 0;
          this.tag('Container.Header.Title').x = 0;
        }
        this._pool.forEach(function (card) {
          card._currentDataIdx = -1;
          card.alpha = 0;
          card.x = -9999;
        });
        this._updateRow();
      }
    }, {
      key: "_handleLeft",
      value: function _handleLeft() {
        if (this._index > 0) {
          this._index--;
          this._updateRow();
          this._refocus();
        }
        return true;
      }
    }, {
      key: "_handleRight",
      value: function _handleRight() {
        if (this._index < this._videos.length - 1) {
          this._index++;
          this._updateRow();
          this._refocus();
        }
        return true;
      }
    }, {
      key: "_handleUp",
      value: function _handleUp() {
        return true;
      }
    }, {
      key: "_handleDown",
      value: function _handleDown() {
        return true;
      }
    }, {
      key: "_inactive",
      value: function _inactive() {
        stopVideoPreview();
      }
    }, {
      key: "_handleBack",
      value: function _handleBack() {
        stopVideoPreview();
        this.fireAncestors('$closeStreamPickerModal');
        return true;
      }
    }, {
      key: "_scheduleFocusedCardPreview",
      value: function _scheduleFocusedCardPreview(targetX) {
        var currentVideo = this._videos && this._videos[this._index];
        if (!currentVideo || !currentVideo.VideoId) {
          stopVideoPreview();
          return;
        }

        // Coordenadas exactas en pantalla (1920x1080) donde está la miniatura 16:9 de la tarjeta enfocada:
        // Container top-left = (960 - 840, 540 - 260) = (120, 280)
        // TrackBounds = +(40, 112) => (160, 392); Slider = +(targetX, 10) => (160 + targetX, 402)
        var screenX = 160 + targetX + this._index * CARD_STEP;
        var screenY = 402;
        scheduleVideoPreview({
          videoId: currentVideo.VideoId,
          rect: {
            x: screenX,
            y: screenY,
            w: CARD_W,
            h: THUMB_H
          },
          cinematicFade: false,
          delayMs: 1300
        });
      }
    }, {
      key: "_updateRow",
      value: function _updateRow() {
        var total = this._videos.length;
        this.tag('Container.Header.Counter').text.text = total > 0 ? "".concat(this._index + 1, " / ").concat(total) : '';
        if (total === 0) return;
        var viewportW = 1600;
        var totalRowW = total * CARD_STEP - 24;
        var targetX = 8;
        if (totalRowW <= viewportW - 16) {
          // Si entran todas las tarjetas en pantalla (2, 3 o 4 vivos), centramos la fila horizontalmente
          targetX = Math.round((viewportW - totalRowW) / 2);
        } else {
          var rawX = -(this._index * CARD_STEP) + 8;
          var minX = viewportW - totalRowW - 8;
          targetX = Math.max(minX, Math.min(8, rawX));
        }
        this.tag('Container.TrackBounds.Slider').x = targetX;
        var leftVisibleCoord = Math.max(0, -targetX);
        var rightVisibleCoord = leftVisibleCoord + viewportW;
        var startIdx = Math.max(0, Math.floor(leftVisibleCoord / CARD_STEP) - 1);
        var endIdx = Math.min(total - 1, Math.ceil(rightVisibleCoord / CARD_STEP) + 1);
        this._pool.forEach(function (card) {
          if (card._currentDataIdx !== -1 && (card._currentDataIdx < startIdx || card._currentDataIdx > endIdx)) {
            card.alpha = 0;
            card._currentDataIdx = -1;
            card.x = -9999;
          }
        });
        for (var i = startIdx; i <= endIdx; i++) {
          var poolIdx = i % POOL_SIZE;
          var card = this._pool[poolIdx];
          if (card._currentDataIdx !== i) {
            card.patch({
              x: i * CARD_STEP,
              alpha: 1,
              item: {
                video: this._videos[i],
                channel: this._channel
              }
            });
            card._currentDataIdx = i;
          }
        }
        this._scheduleFocusedCardPreview(targetX);
      }
    }, {
      key: "_getFocused",
      value: function _getFocused() {
        if (!this._videos || this._videos.length === 0) return this;
        var poolIdx = this._index % POOL_SIZE;
        return this._pool[poolIdx] || this;
      }
    }, {
      key: "$onStreamPicked",
      value: function $onStreamPicked(video) {
        stopVideoPreview();
        if (this._onSelect && video) {
          this._onSelect(video);
        }
      }
    }], [{
      key: "_template",
      value: function _template() {
        return {
          w: 1920,
          h: 1080,
          Backdrop: {
            w: 1920,
            h: 1080,
            rect: true,
            color: 0xe008080c
          },
          Container: {
            mount: 0.5,
            x: 960,
            y: 540,
            w: 1680,
            h: 520,
            rect: true,
            color: COLORS.BG_DARK,
            TopAccent: {
              x: 0,
              y: 0,
              w: 1680,
              h: 5,
              rect: true,
              color: COLORS.NETFLIX_RED
            },
            Header: {
              x: 48,
              y: 28,
              Logo: {
                x: 0,
                y: 4,
                w: 52,
                h: 52,
                alpha: 0
              },
              Eyebrow: {
                x: 68,
                y: 0,
                text: {
                  text: 'EMISIONES EN SIMULTÁNEO',
                  fontSize: 15,
                  fontStyle: 'bold',
                  fontFace: TYPOGRAPHY.FONT_FAMILY,
                  textColor: COLORS.NETFLIX_RED
                }
              },
              Title: {
                x: 68,
                y: 22,
                text: {
                  text: '',
                  fontSize: 32,
                  fontStyle: 'bold',
                  fontFace: TYPOGRAPHY.FONT_FAMILY,
                  textColor: COLORS.TEXT_WHITE,
                  maxLines: 1,
                  wordWrapWidth: 1320,
                  textOverflow: 'ellipsis'
                }
              },
              Counter: {
                mountX: 1,
                x: 1584,
                y: 24,
                text: {
                  text: '',
                  fontSize: 20,
                  fontStyle: 'bold',
                  fontFace: TYPOGRAPHY.FONT_FAMILY,
                  textColor: COLORS.TEXT_GRAY
                }
              }
            },
            TrackBounds: {
              x: 40,
              y: 112,
              w: 1600,
              h: 328,
              clipping: true,
              Slider: {
                x: 8,
                y: 10,
                Items: {}
              }
            },
            FooterHint: {
              mountX: 0.5,
              x: 840,
              y: 472,
              text: {
                text: '◀ ▶  Elegir transmisión     •     OK  Reproducir     •     ↩ ATRÁS  Volver',
                fontSize: 18,
                fontFace: TYPOGRAPHY.FONT_FAMILY,
                textColor: COLORS.TEXT_MUTED
              }
            }
          }
        };
      }
    }]);
  }(Lightning$1.Component);

  var OnDemandModal = /*#__PURE__*/function (_Lightning$Component) {
    function OnDemandModal() {
      _classCallCheck(this, OnDemandModal);
      return _callSuper(this, OnDemandModal, arguments);
    }
    _inherits(OnDemandModal, _Lightning$Component);
    return _createClass(OnDemandModal, [{
      key: "_construct",
      value: function _construct() {
        this._btnIndex = 0; // 0 = Ver transmisiones recientes, 1 = Volver
        this._channel = null;
        this._onViewTransmissions = null;
        this._onClose = null;
      }
    }, {
      key: "_init",
      value: function _init() {
        var _this = this;
        this.tag('Content.Avatar').on('txLoaded', function () {
          _this.tag('Content.Avatar').alpha = 1;
        });
        this.tag('Content.Avatar').on('txError', function () {
          _this.tag('Content.Avatar').alpha = 0;
        });
      }
    }, {
      key: "config",
      set: function set(data) {
        if (!data || !data.channel) return;
        this._channel = data.channel;
        this._onViewTransmissions = data.onViewTransmissions;
        this._onClose = data.onClose;
        this._btnIndex = 0;
        var ch = data.channel;
        var avatarSrc = ch.ChannelImgUrl ? getOptimizedImageUrl(ch.ChannelImgUrl, 160, '', 78) : '';
        if (avatarSrc) {
          this.tag('Content.Avatar').alpha = 0.001;
          this.tag('Content.Avatar').src = avatarSrc;
          this.tag('Content.Name').x = 172;
          this.tag('Content.Meta').x = 172;
          this.tag('Content.Name').text.wordWrapWidth = 528;
          this.tag('Content.Meta').text.wordWrapWidth = 528;
        } else {
          this.tag('Content.Avatar').alpha = 0;
          this.tag('Content.Name').x = 64;
          this.tag('Content.Meta').x = 64;
          this.tag('Content.Name').text.wordWrapWidth = 636;
          this.tag('Content.Meta').text.wordWrapWidth = 636;
        }
        this.tag('Content.Name').text.text = ch.ChannelName || '';
        var metaParts = ['ON DEMAND'];
        if (ch.ChannelCity) {
          metaParts.push(data.provinceName && data.provinceName !== ch.ChannelCity ? "\uD83D\uDCCD ".concat(ch.ChannelCity, ", ").concat(data.provinceName) : "\uD83D\uDCCD ".concat(ch.ChannelCity));
        }
        var upcomingCount = ch.Upcoming ? Object.keys(ch.Upcoming).length : 0;
        if (upcomingCount > 0) {
          metaParts.push("".concat(upcomingCount, " pr\xF3ximas"));
        }
        this.tag('Content.Meta').text.text = metaParts.join('   •   ');
        this.tag('Content.Description').text.text = ch.ChannelDescription || 'Este canal no está en vivo en este momento. Podés ver sus emisiones recientes en Transmisiones o escanear el código QR para ir a su canal de YouTube en el celular.';
        var ytUrl = getYoutubeChannelUrl(ch);
        this.tag('Content.QrCard.QrImage').texture = createQrCanvasTexture(Lightning$1, ytUrl, 252);
        this.tag('Content.QrCard.QrUrl').text.text = formatYoutubeDisplayUrl(ytUrl);
        this._updateButtonsVisual();
      }
    }, {
      key: "_updateButtonsVisual",
      value: function _updateButtonsVisual() {
        var primaryFocused = this._btnIndex === 0;
        var closeFocused = this._btnIndex === 1;
        this.tag('Content.Actions.TransmissionsBtn').patch({
          color: primaryFocused ? COLORS.FOCUS_WHITE : COLORS.NETFLIX_RED,
          Label: {
            text: {
              textColor: primaryFocused ? COLORS.BG_BLACK : COLORS.TEXT_WHITE
            }
          }
        });
        this.tag('Content.Actions.CloseBtn').patch({
          color: closeFocused ? COLORS.FOCUS_WHITE : COLORS.BG_PANEL,
          Label: {
            text: {
              textColor: closeFocused ? COLORS.BG_BLACK : COLORS.TEXT_WHITE
            }
          }
        });
      }
    }, {
      key: "_handleLeft",
      value: function _handleLeft() {
        if (this._btnIndex === 1) {
          this._btnIndex = 0;
          this._updateButtonsVisual();
        }
        return true;
      }
    }, {
      key: "_handleRight",
      value: function _handleRight() {
        if (this._btnIndex === 0) {
          this._btnIndex = 1;
          this._updateButtonsVisual();
        }
        return true;
      }
    }, {
      key: "_handleEnter",
      value: function _handleEnter() {
        if (this._btnIndex === 0 && this._channel && this._onViewTransmissions) {
          var targetChannel = this._channel;
          var openFn = this._onViewTransmissions;
          openFn(targetChannel);
          return true;
        }
        if (this._onClose) this._onClose();
        return true;
      }
    }, {
      key: "_handleBack",
      value: function _handleBack() {
        if (this._onClose) this._onClose();
        return true;
      }
    }, {
      key: "_focus",
      value: function _focus() {
        this._updateButtonsVisual();
      }
    }, {
      key: "_getFocused",
      value: function _getFocused() {
        return this;
      }
    }], [{
      key: "_template",
      value: function _template() {
        return {
          w: 1920,
          h: 1080,
          rect: true,
          color: 0xe008080c,
          Content: {
            mount: 0.5,
            x: 960,
            y: 540,
            w: 1120,
            h: 620,
            rect: true,
            color: COLORS.BG_DARK,
            shader: {
              type: Lightning$1.shaders.RoundedRectangle,
              radius: BORDER_RADIUS.LARGE,
              stroke: 2,
              strokeColor: COLORS.BORDER_LIGHT
            },
            TopAccent: {
              x: 0,
              y: 0,
              w: 1120,
              h: 6,
              rect: true,
              color: COLORS.NETFLIX_RED
            },
            Avatar: {
              x: 64,
              y: 52,
              w: 88,
              h: 88,
              alpha: 0,
              shader: {
                type: Lightning$1.shaders.RoundedRectangle,
                radius: 44
              }
            },
            Name: {
              x: 172,
              y: 54,
              text: {
                text: '',
                fontSize: 38,
                fontStyle: 'bold',
                fontFace: TYPOGRAPHY.FONT_FAMILY,
                textColor: COLORS.TEXT_WHITE,
                maxLines: 1,
                wordWrapWidth: 528,
                textOverflow: 'ellipsis'
              }
            },
            Meta: {
              x: 172,
              y: 108,
              text: {
                text: '',
                fontSize: 20,
                fontStyle: 'bold',
                fontFace: TYPOGRAPHY.FONT_FAMILY,
                textColor: COLORS.NETFLIX_RED,
                maxLines: 1,
                wordWrapWidth: 528,
                textOverflow: 'ellipsis'
              }
            },
            Description: {
              x: 64,
              y: 168,
              text: {
                text: '',
                fontSize: 22,
                fontFace: TYPOGRAPHY.FONT_FAMILY,
                textColor: COLORS.TEXT_LIGHT,
                wordWrapWidth: 636,
                maxLines: 5,
                lineHeight: 32,
                textOverflow: 'ellipsis'
              }
            },
            MobileHintBox: {
              x: 64,
              y: 360,
              w: 636,
              h: 96,
              rect: true,
              color: COLORS.BG_PANEL,
              shader: {
                type: Lightning$1.shaders.RoundedRectangle,
                radius: BORDER_RADIUS.MEDIUM
              },
              HintText: {
                x: 22,
                mountY: 0.5,
                y: 48,
                text: {
                  text: '📱 Escaneá el código QR con la cámara de tu celular para abrir el canal directo en la app de YouTube.',
                  fontSize: 20,
                  fontFace: TYPOGRAPHY.FONT_FAMILY,
                  textColor: COLORS.TEXT_LIGHT,
                  wordWrapWidth: 592,
                  lineHeight: 28
                }
              }
            },
            QrCard: {
              x: 740,
              y: 52,
              w: 316,
              h: 404,
              rect: true,
              color: COLORS.BG_PANEL,
              shader: {
                type: Lightning$1.shaders.RoundedRectangle,
                radius: BORDER_RADIUS.LARGE
              },
              QrImage: {
                x: 32,
                y: 22,
                w: 252,
                h: 252
              },
              QrTitle: {
                mountX: 0.5,
                x: 158,
                y: 292,
                text: {
                  text: 'Abrir canal en YouTube',
                  fontSize: 21,
                  fontStyle: 'bold',
                  fontFace: TYPOGRAPHY.FONT_FAMILY,
                  textColor: COLORS.TEXT_WHITE
                }
              },
              QrSub: {
                mountX: 0.5,
                x: 158,
                y: 324,
                text: {
                  text: 'Apuntá con la cámara del celu',
                  fontSize: 17,
                  fontFace: TYPOGRAPHY.FONT_FAMILY,
                  textColor: COLORS.TEXT_GRAY
                }
              },
              QrUrl: {
                mountX: 0.5,
                x: 158,
                y: 358,
                text: {
                  text: '',
                  fontSize: 17,
                  fontStyle: 'bold',
                  fontFace: TYPOGRAPHY.FONT_FAMILY,
                  textColor: COLORS.ACCENT_BLUE,
                  maxLines: 1,
                  wordWrapWidth: 288,
                  textOverflow: 'ellipsis'
                }
              }
            },
            Actions: {
              y: 512,
              TransmissionsBtn: {
                x: 204,
                w: 428,
                h: 58,
                rect: true,
                color: COLORS.FOCUS_WHITE,
                shader: {
                  type: Lightning$1.shaders.RoundedRectangle,
                  radius: BORDER_RADIUS.MEDIUM
                },
                Label: {
                  mount: 0.5,
                  x: 214,
                  y: 30,
                  text: {
                    text: '📅  Ver transmisiones recientes',
                    fontSize: 22,
                    fontStyle: 'bold',
                    fontFace: TYPOGRAPHY.FONT_FAMILY,
                    textColor: COLORS.BG_BLACK
                  }
                }
              },
              CloseBtn: {
                x: 656,
                w: 260,
                h: 58,
                rect: true,
                color: COLORS.BG_PANEL,
                shader: {
                  type: Lightning$1.shaders.RoundedRectangle,
                  radius: BORDER_RADIUS.MEDIUM
                },
                Label: {
                  mount: 0.5,
                  x: 130,
                  y: 30,
                  text: {
                    text: 'Volver',
                    fontSize: 22,
                    fontStyle: 'bold',
                    fontFace: TYPOGRAPHY.FONT_FAMILY,
                    textColor: COLORS.TEXT_WHITE
                  }
                }
              }
            }
          }
        };
      }
    }]);
  }(Lightning$1.Component);

  var App = /*#__PURE__*/function (_Lightning$Component) {
    function App() {
      _classCallCheck(this, App);
      return _callSuper(this, App, arguments);
    }
    _inherits(App, _Lightning$Component);
    return _createClass(App, [{
      key: "_init",
      value: function _init() {
        var _this = this;
        this._channels = [];
        this._allChannels = [];
        this._provincesList = [];
        this._citiesList = [];
        this._cityProvinceMap = {};
        this._isLoadingChannels = true;
        this._isSilentRefreshing = false;
        this._lastFetchedAt = 0;
        this._pendingAutoRefresh = false;
        this._toastTimer = null;
        this._searchText = '';
        this._selectedProvince = '';
        this._selectedCity = '';
        this._viewMode = 'cards'; // 'cards' | 'grid'
        this._cameFromChannelJump = false;
        this._savedSearchBeforeJump = '';
        this._pendingGridAutoDay = false;
        this._pendingResetGridToday = false;
        this._focusedSection = 'header'; // 'header' | 'content' | 'modal' | 'player' | 'search' | 'select'
        this._contentRowIndex = 0; // 0 = En Vivo Ahora, 1 = Canales On Demand
        this._lastBackTs = 0;

        // Puente universal para botón Atrás físico de Smart TVs (con protección contra doble disparo)
        window.addEventListener('appGoBack', function () {
          var now = Date.now();
          if (now - _this._lastBackTs < 120) return;
          _this._lastBackTs = now;
          var node = _this._getFocused();
          while (node) {
            if (typeof node._handleBack === 'function' && node._handleBack()) {
              break;
            }
            node = node.parent;
          }
        });
        this.tag('Overlays.Info').onClose = function () {
          _this._focusedSection = _this._previousFocus || 'header';
          _this.tag('Overlays.Info').alpha = 0;
          _this.tag('Overlays.Info').visible = false;
          _this._refocus();
          _this._checkPendingRefreshOnHome();
        };
        this.tag('Overlays.Player').onClose = function () {
          _this._focusedSection = 'content';
          _this.tag('Overlays.Player').alpha = 0;
          _this.tag('Overlays.Player').visible = false;
          _this.tag('Main').alpha = 1;
          _this.tag('Background').alpha = 1;
          _this._refocus();
          _this._checkPendingRefreshOnHome();
        };

        // Auto-actualización cada 5 minutos estando en Home (y al despertar el TV de standby)
        var AUTO_REFRESH_MS = 5 * 60 * 1000;
        this._autoRefreshInterval = setInterval(function () {
          if (_this._isOnHomeScreen()) {
            _this._silentRefreshChannels();
          } else {
            _this._pendingAutoRefresh = true;
          }
        }, AUTO_REFRESH_MS);
        this._onVisibilityWake = function () {
          if (document.visibilityState && document.visibilityState !== 'visible') return;
          if (_this._lastFetchedAt > 0 && Date.now() - _this._lastFetchedAt >= AUTO_REFRESH_MS) {
            if (_this._isOnHomeScreen()) {
              _this._silentRefreshChannels();
            } else {
              _this._pendingAutoRefresh = true;
            }
          }
        };
        document.addEventListener('visibilitychange', this._onVisibilityWake);
        window.addEventListener('focus', this._onVisibilityWake);
        this._fetchChannels(false);
        this._fetchProvinces();
      }
    }, {
      key: "_detach",
      value: function _detach() {
        if (this._autoRefreshInterval) {
          clearInterval(this._autoRefreshInterval);
          this._autoRefreshInterval = null;
        }
        if (this._toastTimer) {
          clearTimeout(this._toastTimer);
          this._toastTimer = null;
        }
        if (this._onVisibilityWake) {
          document.removeEventListener('visibilitychange', this._onVisibilityWake);
          window.removeEventListener('focus', this._onVisibilityWake);
        }
      }
    }, {
      key: "_isOnHomeScreen",
      value: function _isOnHomeScreen() {
        return (this._focusedSection === 'content' || this._focusedSection === 'header') && !this._isLoadingChannels && !this._isSilentRefreshing;
      }
    }, {
      key: "_checkPendingRefreshOnHome",
      value: function _checkPendingRefreshOnHome() {
        var AUTO_REFRESH_MS = 5 * 60 * 1000;
        var isStale = this._lastFetchedAt > 0 && Date.now() - this._lastFetchedAt >= AUTO_REFRESH_MS;
        if ((this._pendingAutoRefresh || isStale) && this._isOnHomeScreen()) {
          this._pendingAutoRefresh = false;
          this._silentRefreshChannels();
        }
      }
    }, {
      key: "_showRefreshToast",
      value: function _showRefreshToast(message) {
        var _this2 = this;
        var persistent = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
        var accentColor = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : COLORS.NETFLIX_RED;
        if (this._toastTimer) {
          clearTimeout(this._toastTimer);
          this._toastTimer = null;
        }
        var boxW = Math.max(260, Math.round(message.length * 10.2) + 44);
        this.tag('Main.RefreshToast').patch({
          w: boxW,
          alpha: 1,
          Accent: {
            color: accentColor
          },
          Label: {
            text: {
              text: message
            }
          }
        });
        if (!persistent) {
          this._toastTimer = setTimeout(function () {
            _this2.tag('Main.RefreshToast').alpha = 0;
            _this2._toastTimer = null;
          }, 3500);
        }
      }

      /**
       * Actualiza los canales en segundo plano sin ocultar la pantalla ni perder el foco del control remoto
       */
    }, {
      key: "_silentRefreshChannels",
      value: (function () {
        var _silentRefreshChannels2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
          var freshChannels, _t;
          return _regenerator().w(function (_context) {
            while (1) switch (_context.p = _context.n) {
              case 0:
                if (!(this._isLoadingChannels || this._isSilentRefreshing)) {
                  _context.n = 1;
                  break;
                }
                return _context.a(2);
              case 1:
                this._isSilentRefreshing = true;
                this._pendingAutoRefresh = false;
                this._showRefreshToast('↻ Actualizando programación...', true, COLORS.ACCENT_BLUE);
                this._updateHeaderAndFooterOnly();
                _context.p = 2;
                _context.n = 3;
                return getChannels({
                  forceRefresh: true
                });
              case 3:
                freshChannels = _context.v;
                this._allChannels = freshChannels;
                this._lastFetchedAt = Date.now();
                this._filterChannelsArray();
                if (this._focusedSection !== 'player') {
                  this._updateUI();
                  this._refocus();
                }
                this._showRefreshToast('✓ Programación actualizada', false, COLORS.NETFLIX_RED);
                _context.n = 5;
                break;
              case 4:
                _context.p = 4;
                _t = _context.v;
                console.error('Error en auto-actualización:', _t);
                this._showRefreshToast('⚠ Actualice la data desde "Actualizar"', true, COLORS.NETFLIX_RED);
              case 5:
                _context.p = 5;
                this._isSilentRefreshing = false;
                this._updateHeaderAndFooterOnly();
                return _context.f(5);
              case 6:
                return _context.a(2);
            }
          }, _callee, this, [[2, 4, 5, 6]]);
        }));
        function _silentRefreshChannels() {
          return _silentRefreshChannels2.apply(this, arguments);
        }
        return _silentRefreshChannels;
      }())
    }, {
      key: "_fetchChannels",
      value: function () {
        var _fetchChannels2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
          var _this3 = this;
          var forceRefresh,
            freshChannels,
            _args2 = arguments,
            _t2;
          return _regenerator().w(function (_context2) {
            while (1) switch (_context2.p = _context2.n) {
              case 0:
                forceRefresh = _args2.length > 0 && _args2[0] !== undefined ? _args2[0] : false;
                _context2.p = 1;
                this._isLoadingChannels = true;
                this._pendingAutoRefresh = false;
                this.tag('Main.RefreshToast').alpha = 0;
                this._updateUI();
                _context2.n = 2;
                return getChannels({
                  forceRefresh: forceRefresh
                });
              case 2:
                freshChannels = _context2.v;
                this._allChannels = freshChannels;
                this._lastFetchedAt = Date.now();
                this._filterChannelsArray();
                if (this._channels.length > 0 && this._focusedSection === 'header' && !forceRefresh) {
                  this._focusedSection = 'content';
                }
                prevalidateAllScheduleChannels(this._allChannels, function (cleanedAll) {
                  _this3._allChannels = cleanedAll;
                  _this3._filterChannelsArray();
                  if (_this3._viewMode === 'grid' && !_this3._isLoadingChannels && _this3._focusedSection !== 'player') {
                    _this3._updateUI();
                  }
                });
                _context2.n = 4;
                break;
              case 3:
                _context2.p = 3;
                _t2 = _context2.v;
                console.error('Error en App al cargar canales:', _t2);
              case 4:
                _context2.p = 4;
                this._isLoadingChannels = false;
                this._updateUI();
                this._refocus();
                return _context2.f(4);
              case 5:
                return _context2.a(2);
            }
          }, _callee2, this, [[1, 3, 4, 5]]);
        }));
        function _fetchChannels() {
          return _fetchChannels2.apply(this, arguments);
        }
        return _fetchChannels;
      }()
    }, {
      key: "_fetchProvinces",
      value: function () {
        var _fetchProvinces2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
          var data, _t3;
          return _regenerator().w(function (_context3) {
            while (1) switch (_context3.p = _context3.n) {
              case 0:
                _context3.p = 0;
                _context3.n = 1;
                return getProvinces();
              case 1:
                data = _context3.v;
                this._provincesList = data.provinces;
                this._cityProvinceMap = data.cityProvinceMap;
                this._citiesList = Object.keys(this._cityProvinceMap).sort();
                this._updateUI();
                _context3.n = 3;
                break;
              case 2:
                _context3.p = 2;
                _t3 = _context3.v;
                console.error('Error cargando provincias:', _t3);
              case 3:
                return _context3.a(2);
            }
          }, _callee3, this, [[0, 2]]);
        }));
        function _fetchProvinces() {
          return _fetchProvinces2.apply(this, arguments);
        }
        return _fetchProvinces;
      }()
    }, {
      key: "_filterChannelsArray",
      value: function _filterChannelsArray() {
        var _this4 = this;
        var filtered = this._allChannels;
        if (this._searchText.trim() !== '') {
          var q = this._searchText.toLowerCase();
          if (this._cameFromChannelJump) {
            // Al saltar desde un canal específico, filtramos exactamente ese canal
            var exact = filtered.filter(function (c) {
              return c.ChannelName.toLowerCase() === q;
            });
            filtered = exact.length > 0 ? exact : filtered.filter(function (c) {
              return c.ChannelName.toLowerCase().indexOf(q) !== -1;
            });
          } else {
            filtered = filtered.filter(function (c) {
              return c.ChannelName.toLowerCase().indexOf(q) !== -1;
            });
          }
        }
        if (this._selectedProvince !== '') {
          this._citiesList = Object.keys(this._cityProvinceMap).filter(function (c) {
            return _this4._cityProvinceMap[c] === _this4._selectedProvince;
          }).sort();
          if (this._citiesList.indexOf(this._selectedCity) === -1) {
            this._selectedCity = '';
          }
          filtered = filtered.filter(function (c) {
            if (!c.ChannelCity) return false;
            return _this4._cityProvinceMap[c.ChannelCity] === _this4._selectedProvince;
          });
        } else {
          this._citiesList = Object.keys(this._cityProvinceMap).sort();
        }
        if (this._selectedCity !== '') {
          filtered = filtered.filter(function (c) {
            return c.ChannelCity === _this4._selectedCity;
          });
        }
        this._channels = filtered;
      }
    }, {
      key: "_applyFilters",
      value: function _applyFilters() {
        this._filterChannelsArray();
        this._contentRowIndex = 0;
        this._updateUI();
      }
    }, {
      key: "$onChannelsSanitized",
      value: function $onChannelsSanitized() {
        this._allChannels = purgeDeletedFromChannels(this._allChannels);
        this._filterChannelsArray();
      }
    }, {
      key: "$onChannelFocused",
      value: function $onChannelFocused(channel) {
        if (!channel) return;
        var provinceName = channel.ChannelCity ? this._cityProvinceMap[channel.ChannelCity] || '' : '';
        var allowVideoPreview = this._viewMode === 'cards' && this._focusedSection === 'content' && !this._isLoadingChannels;
        this.tag('Main.Content.CardsSection.Hero').featured = {
          channel: channel,
          provinceName: provinceName,
          allowVideoPreview: allowVideoPreview
        };
      }
    }, {
      key: "_openInfoModal",
      value: function _openInfoModal() {
        var _this5 = this;
        var channelOrNull = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
        stopVideoPreview();
        this._previousFocus = this._focusedSection;
        this._focusedSection = 'modal';
        var channelObj = null;
        if (channelOrNull && _typeof(channelOrNull) === 'object') {
          channelObj = channelOrNull;
        } else if (typeof channelOrNull === 'string') {
          channelObj = this._allChannels.find(function (c) {
            return c.ChannelName === channelOrNull;
          }) || null;
        }
        var provinceName = channelObj && channelObj.ChannelCity ? this._cityProvinceMap[channelObj.ChannelCity] || '' : '';
        this.tag('Overlays.Info').visible = true;
        this.tag('Overlays.Info').alpha = 1;
        this.tag('Overlays.Info').modalData = channelObj ? {
          channel: channelObj,
          provinceName: provinceName,
          hideTransmissionsAction: this._viewMode === 'grid',
          onPlayChannel: function onPlayChannel(ch) {
            return _this5._playChannel(ch);
          }
        } : null;
        this._refocus();
      }
    }, {
      key: "$onOpenOnDemandModal",
      value: function $onOpenOnDemandModal(channel) {
        var _this6 = this;
        if (!channel) return;
        stopVideoPreview();
        this._previousFocus = this._focusedSection;
        this._focusedSection = 'onDemand';
        var provinceName = channel.ChannelCity ? this._cityProvinceMap[channel.ChannelCity] || '' : '';
        this.tag('Overlays.OnDemand').visible = true;
        this.tag('Overlays.OnDemand').alpha = 1;
        this.tag('Overlays.OnDemand').config = {
          channel: channel,
          provinceName: provinceName,
          onViewTransmissions: function onViewTransmissions(ch) {
            _this6.tag('Overlays.OnDemand').alpha = 0;
            _this6.tag('Overlays.OnDemand').visible = false;
            _this6._openChannelTransmissions(ch);
          },
          onClose: function onClose() {
            return _this6.$closeOnDemandModal();
          }
        };
        this._refocus();
      }
    }, {
      key: "$closeOnDemandModal",
      value: function $closeOnDemandModal() {
        this.tag('Overlays.OnDemand').alpha = 0;
        this.tag('Overlays.OnDemand').visible = false;
        this._focusedSection = this._previousFocus === 'content' && this._channels.length > 0 ? 'content' : 'header';
        this._refocus();
        this._checkPendingRefreshOnHome();
      }
    }, {
      key: "_syncRailsScroll",
      value: function _syncRailsScroll() {
        var liveRow = this.tag('Main.Content.CardsSection.RailsViewport.RailsSlider.CardsLive');
        var demandRow = this.tag('Main.Content.CardsSection.RailsViewport.RailsSlider.CardsDemand');
        var slider = this.tag('Main.Content.CardsSection.RailsViewport.RailsSlider');
        var hasLive = liveRow.visible;
        var hasDemand = demandRow.visible;
        var targetY = 0;
        if (hasLive && hasDemand && this._contentRowIndex === 1) {
          targetY = -256;
        }
        slider.y = targetY;
        var activeRow = this._contentRowIndex === 0 && hasLive ? liveRow : hasDemand ? demandRow : hasLive ? liveRow : null;
        if (activeRow) {
          var ch = activeRow.getFocusedChannel();
          if (ch) this.$onChannelFocused(ch);
        }
      }
    }, {
      key: "_updateUI",
      value: function _updateUI() {
        var _this7 = this;
        var hasAnyLoaded = this._allChannels.length > 0;
        var hasFiltered = this._channels.length > 0;
        var hasActiveFilters = Boolean(this._searchText || this._selectedProvince || this._selectedCity);
        var canalesEnVivo = this._channels.filter(function (c) {
          return c.Actives && Object.keys(c.Actives).length > 0;
        });
        var canalesOnDemand = this._channels.filter(function (c) {
          return !c.Actives || Object.keys(c.Actives).length === 0;
        });
        this.tag('Main.Content.Status').status = {
          isLoading: this._isLoadingChannels,
          hasChannels: hasFiltered,
          hasFilteredChannels: hasFiltered || !hasAnyLoaded,
          searchText: this._searchText,
          hasActiveFilters: hasActiveFilters
        };
        var gridComp = this.tag('Main.Content.Grid');
        var cardsSection = this.tag('Main.Content.CardsSection');
        var liveRow = this.tag('Main.Content.CardsSection.RailsViewport.RailsSlider.CardsLive');
        var demandRow = this.tag('Main.Content.CardsSection.RailsViewport.RailsSlider.CardsDemand');
        if (hasFiltered && !this._isLoadingChannels) {
          var sharedCallbacks = {
            navigateYouTube: function navigateYouTube(url, videoMeta) {
              return _this7._openPlayer(url, videoMeta);
            },
            toggleInfo: function toggleInfo(channelRef) {
              return _this7._openInfoModal(channelRef);
            },
            abrirCanal: function abrirCanal(channel) {
              return _this7._playChannel(channel);
            },
            abrirCanalOnStreams: function abrirCanalOnStreams(channel) {
              return _this7._playChannel(channel);
            },
            abrirCanalOnDemand: function abrirCanalOnDemand(channel) {
              return _this7._playChannel(channel);
            }
          };
          if (this._viewMode === 'grid') {
            cardsSection.alpha = 0;
            cardsSection.visible = false;
            var autoFocusBestDay = this._pendingGridAutoDay;
            var resetToToday = this._pendingResetGridToday;
            this._pendingGridAutoDay = false;
            this._pendingResetGridToday = false;
            gridComp.visible = true;
            gridComp.alpha = 1;
            gridComp.config = _objectSpread2({
              channels: this._channels,
              autoFocusBestDay: autoFocusBestDay,
              resetToToday: resetToToday
            }, sharedCallbacks);
          } else {
            gridComp.alpha = 0;
            gridComp.visible = false;
            cardsSection.visible = true;
            cardsSection.alpha = 1;
            var showLive = canalesEnVivo.length > 0;
            var showDemand = canalesOnDemand.length > 0;
            liveRow.visible = showLive;
            liveRow.alpha = showLive ? 1 : 0;
            demandRow.visible = showDemand;
            demandRow.alpha = showDemand ? 1 : 0;
            if (showLive) {
              liveRow.y = 8;
              liveRow.category = _objectSpread2({
                title: 'AHORA',
                channels: canalesEnVivo
              }, sharedCallbacks);
            }
            if (showDemand) {
              demandRow.y = showLive ? 320 : 8;
              demandRow.category = _objectSpread2({
                title: 'ON DEMAND',
                channels: canalesOnDemand
              }, sharedCallbacks);
            }
            if (this._contentRowIndex === 0 && !showLive && showDemand) {
              this._contentRowIndex = 1;
            } else if (this._contentRowIndex === 1 && !showDemand && showLive) {
              this._contentRowIndex = 0;
            }
            this._syncRailsScroll(true);
          }
        } else {
          gridComp.alpha = 0;
          gridComp.visible = false;
          cardsSection.alpha = 0;
          cardsSection.visible = false;
        }
        this._updateHeaderAndFooterOnly(canalesEnVivo.length);
      }
    }, {
      key: "_updateHeaderAndFooterOnly",
      value: function _updateHeaderAndFooterOnly() {
        var _this8 = this;
        var liveCountOverride = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
        var busy = Boolean(this._isLoadingChannels || this._isSilentRefreshing);
        var liveCount = typeof liveCountOverride === 'number' ? liveCountOverride : this._channels.filter(function (c) {
          return c.Actives && Object.keys(c.Actives).length > 0;
        }).length;
        this.tag('Main.Header').config = {
          searchText: this._searchText,
          viewMode: this._viewMode,
          selectedProvince: this._selectedProvince,
          selectedCity: this._selectedCity,
          provinces: this._provincesList,
          cities: this._citiesList,
          isRefreshing: busy,
          callbacks: {
            onViewModeChange: function onViewModeChange(mode) {
              stopVideoPreview();
              if (_this8._cameFromChannelJump) {
                _this8._cameFromChannelJump = false;
                _this8._searchText = _this8._savedSearchBeforeJump || '';
                _this8._pendingResetGridToday = true;
                _this8._filterChannelsArray();
              }
              _this8._viewMode = mode;
              if (_this8._channels.length > 0 && !_this8._isLoadingChannels) {
                _this8._focusedSection = 'content';
              }
              _this8._updateUI();
              _this8._refocus();
            },
            onSearchClick: function onSearchClick() {
              stopVideoPreview();
              _this8._previousFocus = _this8._focusedSection;
              _this8._focusedSection = 'search';
              _this8.tag('Overlays.Search').visible = true;
              _this8.tag('Overlays.Search').alpha = 1;
              _this8.tag('Overlays.Search').config = {
                searchText: _this8._searchText,
                onSearch: function onSearch(text) {
                  return _this8._performSearch(text);
                }
              };
              _this8._refocus();
            },
            onProvinceClick: function onProvinceClick() {
              stopVideoPreview();
              _this8._previousFocus = _this8._focusedSection;
              _this8._focusedSection = 'select';
              _this8.tag('Overlays.Select').visible = true;
              _this8.tag('Overlays.Select').alpha = 1;
              _this8.tag('Overlays.Select').config = {
                title: 'Filtrar por Provincia',
                selectedValue: _this8._selectedProvince,
                options: [{
                  label: 'Todas las provincias',
                  value: ''
                }].concat(_toConsumableArray(_this8._provincesList.map(function (p) {
                  return {
                    label: p,
                    value: p
                  };
                }))),
                onSelect: function onSelect(prov) {
                  _this8._selectedProvince = prov;
                  _this8._applyFilters();
                  _this8.$closeSelectModal();
                }
              };
              _this8._refocus();
            },
            onCityClick: function onCityClick() {
              if (!_this8._citiesList || _this8._citiesList.length === 0) return;
              stopVideoPreview();
              _this8._previousFocus = _this8._focusedSection;
              _this8._focusedSection = 'select';
              _this8.tag('Overlays.Select').visible = true;
              _this8.tag('Overlays.Select').alpha = 1;
              _this8.tag('Overlays.Select').config = {
                title: 'Filtrar por Ciudad',
                selectedValue: _this8._selectedCity,
                options: [{
                  label: 'Todas las ciudades',
                  value: ''
                }].concat(_toConsumableArray(_this8._citiesList.map(function (c) {
                  return {
                    label: c,
                    value: c
                  };
                }))),
                onSelect: function onSelect(city) {
                  _this8._selectedCity = city;
                  _this8._applyFilters();
                  _this8.$closeSelectModal();
                }
              };
              _this8._refocus();
            },
            onRefresh: function onRefresh() {
              return _this8._fetchChannels(true);
            },
            onShowInfo: function onShowInfo() {
              return _this8._openInfoModal(null);
            }
          }
        };
        this.tag('Main.Footer').config = {
          viewMode: this._viewMode,
          liveCount: liveCount,
          totalCount: this._channels.length,
          isRefreshing: busy
        };
      }

      /**
       * Navega internamente a la pestaña de Transmisiones filtrando por el canal elegido
       * y posicionándose automáticamente en el día más reciente con contenido.
       */
    }, {
      key: "_openChannelTransmissions",
      value: function _openChannelTransmissions(channel) {
        if (!channel || !channel.ChannelName) return;
        stopVideoPreview();
        if (!this._cameFromChannelJump) {
          this._savedSearchBeforeJump = this._searchText;
          this._savedRowBeforeJump = this._contentRowIndex;
        }
        this._cameFromChannelJump = true;
        this._searchText = channel.ChannelName;
        this._viewMode = 'grid';
        this._pendingGridAutoDay = true;
        this._focusedSection = 'content';
        this._filterChannelsArray();
        this._updateUI();
        this._refocus();
      }

      /**
       * Reproduce en el reproductor interno si está en vivo; de lo contrario lleva
       * a la pestaña de Transmisiones filtrada por ese canal (nunca sale de la app).
       */
    }, {
      key: "_playChannel",
      value: function _playChannel(channel) {
        if (!channel) return;
        var activeVideos = channel.ActiveList || Object.values(channel.Actives || {});
        if (activeVideos.length > 0 && activeVideos[0].VideoId) {
          var mainVid = activeVideos[0];
          this._openPlayer("https://www.youtube.com/watch?v=".concat(mainVid.VideoId), _objectSpread2(_objectSpread2({}, mainVid), {}, {
            Live: mainVid.Live !== false
          }));
          return;
        }
        this._openChannelTransmissions(channel);
      }
    }, {
      key: "_resolvePlaybackMeta",
      value: function _resolvePlaybackMeta(videoId) {
        var rawMeta = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
        var source = rawMeta;
        var bucketType = null;
        if (!source && videoId && this._allChannels) {
          for (var i = 0; i < this._allChannels.length; i++) {
            var ch = this._allChannels[i];
            if (ch.Actives && ch.Actives[videoId]) {
              source = ch.Actives[videoId];
              bucketType = 'active';
              break;
            }
            if (ch.Past && ch.Past[videoId]) {
              source = ch.Past[videoId];
              bucketType = 'past';
              break;
            }
            if (ch.Upcoming && ch.Upcoming[videoId]) {
              source = ch.Upcoming[videoId];
              bucketType = 'upcoming';
              break;
            }
          }
        }
        if (!source) {
          return {
            isLive: true,
            isPremiere: false,
            isPast: false,
            referenceDate: ''
          };
        }
        var isLive = Boolean(bucketType === 'active' || source.Live);
        var isPremiere = Boolean(source.IsPremiere || source.WasPremiere);
        var isPast = Boolean(!isLive && (bucketType === 'past' || source.IsPast || source.ActualEndTime || source.EndedAt));
        var referenceDate = isPast ? source.ActualEndTime || source.EndedAt || source.ActualStartTime || source.EffectiveStartTime || source.ScheduledStartTime || '' : source.ActualStartTime || source.ScheduledStartTime || source.EffectiveStartTime || source.AddedAt || '';
        return {
          isLive: isLive,
          isPremiere: isPremiere,
          isPast: isPast,
          referenceDate: referenceDate
        };
      }
    }, {
      key: "_openPlayer",
      value: function _openPlayer(url) {
        var videoMeta = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
        if (!url) return;
        stopVideoPreview();
        var match = url.match(/v=([^&]+)/);
        if (match && match[1]) {
          var videoId = match[1];
          this._focusedSection = 'player';
          this.tag('Overlays.Player').playbackMeta = this._resolvePlaybackMeta(videoId, videoMeta);
          this.tag('Overlays.Player').videoId = videoId;
          this.tag('Overlays.Player').alpha = 1;
          this.tag('Overlays.Player').visible = true;
          this.tag('Main').alpha = 0;
          this.tag('Background').alpha = 0;
          this._refocus();
        }
      }
    }, {
      key: "_performSearch",
      value: function _performSearch(text) {
        this._cameFromChannelJump = false;
        this._savedSearchBeforeJump = '';
        this._searchText = text.toLowerCase();
        this._applyFilters();
        this._focusedSection = this._channels.length > 0 ? 'content' : 'header';
        this._refocus();
      }
    }, {
      key: "$onSelectStream",
      value: function $onSelectStream(data) {
        var _this9 = this;
        stopVideoPreview();
        var channel = data.channel,
          activeVideos = data.activeVideos;
        this._previousFocus = this._focusedSection;
        this._focusedSection = 'streamPicker';
        this.tag('Overlays.StreamPicker').visible = true;
        this.tag('Overlays.StreamPicker').alpha = 1;
        this.tag('Overlays.StreamPicker').config = {
          channel: channel,
          activeVideos: activeVideos,
          onSelect: function onSelect(chosen) {
            _this9.tag('Overlays.StreamPicker').alpha = 0;
            _this9.tag('Overlays.StreamPicker').visible = false;
            _this9._openPlayer("https://www.youtube.com/watch?v=".concat(chosen.VideoId), _objectSpread2(_objectSpread2({}, chosen), {}, {
              Live: chosen.Live !== false
            }));
          }
        };
        this._refocus();
      }
    }, {
      key: "$closeStreamPickerModal",
      value: function $closeStreamPickerModal() {
        this.tag('Overlays.StreamPicker').alpha = 0;
        this.tag('Overlays.StreamPicker').visible = false;
        this._focusedSection = this._previousFocus === 'content' && this._channels.length > 0 ? 'content' : 'header';
        this._updateUI();
        this._refocus();
        this._checkPendingRefreshOnHome();
      }
    }, {
      key: "$closeSearchModal",
      value: function $closeSearchModal() {
        this.tag('Overlays.Search').alpha = 0;
        this.tag('Overlays.Search').visible = false;
        this._focusedSection = this._previousFocus === 'content' && this._channels.length > 0 ? 'content' : 'header';
        this._updateUI();
        this._refocus();
        this._checkPendingRefreshOnHome();
      }
    }, {
      key: "$closeSelectModal",
      value: function $closeSelectModal() {
        this.tag('Overlays.Select').alpha = 0;
        this.tag('Overlays.Select').visible = false;
        this._focusedSection = this._previousFocus === 'content' && this._channels.length > 0 ? 'content' : 'header';
        this._updateUI();
        this._refocus();
        this._checkPendingRefreshOnHome();
      }
    }, {
      key: "_handleUp",
      value: function _handleUp() {
        if (this._focusedSection === 'content') {
          var liveRow = this.tag('Main.Content.CardsSection.RailsViewport.RailsSlider.CardsLive');
          if (this._viewMode === 'cards' && this._contentRowIndex === 1 && liveRow.visible) {
            this._contentRowIndex = 0;
            this._syncRailsScroll();
            this._refocus();
            return true;
          }
          stopVideoPreview();
          this._focusedSection = 'header';
          this._refocus();
          return true;
        }
        return true;
      }
    }, {
      key: "_handleDown",
      value: function _handleDown() {
        if (this._focusedSection === 'header') {
          if (this._channels.length > 0 && !this._isLoadingChannels) {
            this._focusedSection = 'content';
            this._refocus();
          }
          return true;
        }
        if (this._focusedSection === 'content' && this._viewMode === 'cards') {
          var demandRow = this.tag('Main.Content.CardsSection.RailsViewport.RailsSlider.CardsDemand');
          if (this._contentRowIndex === 0 && demandRow.visible) {
            this._contentRowIndex = 1;
            this._syncRailsScroll();
            this._refocus();
            return true;
          }
          return true;
        }
        return true;
      }
    }, {
      key: "_getFocused",
      value: function _getFocused() {
        if (this._focusedSection === 'search') return this.tag('Overlays.Search');
        if (this._focusedSection === 'select') return this.tag('Overlays.Select');
        if (this._focusedSection === 'streamPicker') return this.tag('Overlays.StreamPicker');
        if (this._focusedSection === 'onDemand') return this.tag('Overlays.OnDemand');
        if (this._focusedSection === 'modal') return this.tag('Overlays.Info');
        if (this._focusedSection === 'player') return this.tag('Overlays.Player');
        if (this._focusedSection === 'header') return this.tag('Main.Header');
        if (this._focusedSection === 'content') {
          var gridComp = this.tag('Main.Content.Grid');
          var liveRow = this.tag('Main.Content.CardsSection.RailsViewport.RailsSlider.CardsLive');
          var demandRow = this.tag('Main.Content.CardsSection.RailsViewport.RailsSlider.CardsDemand');
          if (this._viewMode === 'grid' && gridComp.visible) {
            return gridComp;
          }
          if (this._viewMode === 'cards') {
            if (this._contentRowIndex === 0 && liveRow.visible) return liveRow;
            if (this._contentRowIndex === 1 && demandRow.visible) return demandRow;
            if (liveRow.visible) {
              this._contentRowIndex = 0;
              return liveRow;
            }
            if (demandRow.visible) {
              this._contentRowIndex = 1;
              return demandRow;
            }
          }
        }
        return this.tag('Main.Header');
      }
    }, {
      key: "_handleBack",
      value: function _handleBack() {
        // Si entramos a Transmisiones desde un canal On Demand, Atrás nos devuelve directo a Inicio en esa fila
        if (this._cameFromChannelJump && this._viewMode === 'grid') {
          this._cameFromChannelJump = false;
          this._searchText = this._savedSearchBeforeJump || '';
          this._pendingResetGridToday = true;
          this._viewMode = 'cards';
          this._contentRowIndex = typeof this._savedRowBeforeJump === 'number' ? this._savedRowBeforeJump : 1;
          this._focusedSection = 'content';
          this._filterChannelsArray();
          this._updateUI();
          this._refocus();
          return true;
        }
        if (this._focusedSection === 'content') {
          stopVideoPreview();
          this._focusedSection = 'header';
          this._refocus();
          return true;
        }
        return true;
      }
    }], [{
      key: "getFonts",
      value: function getFonts() {
        return [{
          family: 'Regular',
          url: Utils.asset('fonts/Roboto-Regular.ttf')
        }];
      }
    }, {
      key: "_template",
      value: function _template() {
        return {
          w: 1920,
          h: 1080,
          Background: {
            w: 1920,
            h: 1080,
            Base: {
              w: 1920,
              h: 1080,
              rect: true,
              color: COLORS.BG_CANVAS
            },
            Atmosphere: {
              w: 1920,
              h: 1080,
              alpha: 0.22,
              src: Utils.asset('images/background.png')
            }
          },
          Main: {
            Header: {
              type: AppHeader,
              x: 0,
              y: 0,
              zIndex: 20
            },
            Content: {
              x: 0,
              y: 96,
              w: 1920,
              h: 936,
              Status: {
                type: StatusDisplay
              },
              Grid: {
                type: ScheduleGrid,
                alpha: 0,
                visible: false
              },
              CardsSection: {
                alpha: 0,
                visible: false,
                Hero: {
                  type: HeroBanner,
                  x: 0,
                  y: 0
                },
                RailsViewport: {
                  x: 0,
                  y: 350,
                  w: 1920,
                  h: 586,
                  clipping: true,
                  RailsSlider: {
                    x: 0,
                    y: 0,
                    CardsLive: {
                      type: ChannelCategoryRow,
                      alpha: 0,
                      visible: false,
                      y: 8
                    },
                    CardsDemand: {
                      type: ChannelCategoryRow,
                      alpha: 0,
                      visible: false,
                      y: 320
                    }
                  }
                }
              }
            },
            Footer: {
              type: AppFooter,
              x: 0,
              y: 1032,
              zIndex: 15
            },
            RefreshToast: {
              mountX: 1,
              x: 1856,
              y: 112,
              w: 360,
              h: 48,
              alpha: 0,
              zIndex: 25,
              rect: true,
              color: 0xf0141418,
              Accent: {
                x: 0,
                y: 0,
                w: 5,
                h: 48,
                rect: true,
                color: COLORS.NETFLIX_RED
              },
              Label: {
                mountY: 0.5,
                x: 20,
                y: 25,
                text: {
                  text: '',
                  fontSize: 18,
                  fontStyle: 'bold',
                  fontFace: TYPOGRAPHY.FONT_FAMILY,
                  textColor: COLORS.TEXT_WHITE
                }
              }
            }
          },
          Overlays: {
            Player: {
              type: TVPlayer,
              alpha: 0,
              visible: false,
              zIndex: 40
            },
            Info: {
              type: InfoModal,
              alpha: 0,
              visible: false,
              zIndex: 30
            },
            Search: {
              type: SearchModal,
              alpha: 0,
              visible: false,
              zIndex: 35
            },
            Select: {
              type: SelectModal,
              alpha: 0,
              visible: false,
              zIndex: 36
            },
            StreamPicker: {
              type: StreamPickerModal,
              alpha: 0,
              visible: false,
              zIndex: 37
            },
            OnDemand: {
              type: OnDemandModal,
              alpha: 0,
              visible: false,
              zIndex: 38
            }
          }
        };
      }
    }]);
  }(Lightning$1.Component);

  function index () {
    var appSettings = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    var platformSettings = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    var appData = arguments.length > 2 ? arguments[2] : undefined;
    appSettings.debug = false;
    appSettings.showVersion = false;
    platformSettings.inspector = false;

    // 1. Detectar soporte real de WebGL en el TV Box / Smart TV:
    // En muchos TV Box (Mali-400/450, Rockchip, Allwinner) window.WebGLRenderingContext existe,
    // pero getContext('webgl') devuelve null y Lightning lanza Error fatal dejando pantalla negra.
    // Si falla WebGL, activamos automáticamente el motor Canvas2D integrado de Lightning.
    appSettings.stage = appSettings.stage || {};
    var webglAvailable = false;
    try {
      var probeCanvas = document.createElement('canvas');
      var glOpts = {
        alpha: true,
        antialias: false,
        premultipliedAlpha: true,
        stencil: true,
        preserveDrawingBuffer: false
      };
      var gl = probeCanvas.getContext('webgl', glOpts) || probeCanvas.getContext('experimental-webgl', glOpts) || probeCanvas.getContext('webgl2', glOpts);
      webglAvailable = Boolean(gl);
    } catch (err) {
      webglAvailable = false;
    }
    if (!webglAvailable) {
      appSettings.stage.canvas2d = true;
      appSettings.stage.w = 1280;
      appSettings.stage.h = 720;
      appSettings.stage.precision = 1280 / 1920;
    } else {
      // Forzar renderizado nativo Full HD 1920x1080 (precision: 1):
      // En Android TV 1080p (densidad 240dpi / dpr 1.5), window.innerHeight vale 720 CSS px
      // (720 * 1.5 = 1080 físicos) y Lightning SDK bajaba erróneamente el canvas a 720p.
      appSettings.stage.w = 1920;
      appSettings.stage.h = 1080;
      appSettings.stage.precision = 1;
      platformSettings.width = 1920;
      platformSettings.height = 1080;
    }

    // 2. Cargador de fuentes a prueba de fallos para Web + Smart TV + Android TV (7 a 14):
    // - Carga Roboto-Regular.ttf antes de dibujar el canvas (evita que en Windows/Web salga Times New Roman).
    // - Si Android 7-11 WebView rechaza url(.ttf) por MIME null, carga el binario por ArrayBuffer.
    // - Jamás rechaza la promesa (con timeout de seguridad), evitando cualquier pantalla negra.
    platformSettings.fontLoader = function (fonts, store) {
      if (!Array.isArray(fonts) || fonts.length === 0 || typeof window.FontFace !== 'function') {
        return Promise.resolve();
      }
      var registerLoadedFace = function registerLoadedFace(face) {
        if (face && document.fonts && typeof document.fonts.add === 'function') {
          if (Array.isArray(store)) store.push(face);
          document.fonts.add(face);
        }
      };
      var loadSingleFont = function loadSingleFont(fontDef) {
        var _ref = fontDef || {},
          family = _ref.family,
          url = _ref.url,
          descriptors = _ref.descriptors;
        if (!family || !url) return Promise.resolve();
        var tryUrlLoad = function tryUrlLoad() {
          var face = new window.FontFace(family, "url(".concat(url, ")"), descriptors || {});
          return face.load().then(function (loaded) {
            registerLoadedFace(loaded || face);
          });
        };
        var tryBinaryFallback = function tryBinaryFallback() {
          if (typeof window.fetch !== 'function') return Promise.resolve();
          return window.fetch(url).then(function (res) {
            return res && res.ok ? res.arrayBuffer() : Promise.reject(new Error('HTTP'));
          }).then(function (buf) {
            var face = new window.FontFace(family, buf, descriptors || {});
            return face.load().then(function (loaded) {
              registerLoadedFace(loaded || face);
            });
          }).catch(function () {});
        };
        return tryUrlLoad().catch(function () {
          return tryBinaryFallback();
        });
      };
      var allLoads = Promise.all(fonts.map(function (f) {
        return loadSingleFont(f);
      })).catch(function () {});
      var safetyTimeout = new Promise(function (resolve) {
        return setTimeout(resolve, 2500);
      });
      return Promise.race([allLoads, safetyTimeout]);
    };
    var style = document.createElement('style');
    style.innerHTML = "\n    html, body {\n      margin: 0; padding: 0;\n      width: 100%; height: 100%;\n      overflow: hidden; background-color: #141414;\n      font-family: 'Regular', Roboto, Arial, sans-serif;\n    }\n    canvas {\n      width: 100% !important; height: 100% !important;\n      position: absolute !important; top: 0; left: 0;\n      z-index: 1 !important;\n    }\n  ";
    document.head.appendChild(style);
    var fireGoBack = function fireGoBack() {
      window.dispatchEvent(new CustomEvent('appGoBack'));
      var escEvent = new KeyboardEvent('keydown', {
        key: 'Escape',
        code: 'Escape',
        bubbles: true
      });
      Object.defineProperty(escEvent, 'keyCode', {
        get: function get() {
          return 27;
        }
      });
      window.dispatchEvent(escEvent);
    };

    // 1. TRAMPA CAPACITOR (ANDROID TV / TV BOX)
    if (window.Capacitor && window.Capacitor.isNativePlatform()) {
      try {
        App$1.addListener('backButton', function () {
          return fireGoBack();
        });
      } catch (err) {
        // Ignorar si el plugin no está disponible
      }
    }

    // 2. TRAMPAS PARA SMART TV (SAMSUNG / LG / ETC)
    window.addEventListener('keydown', function (e) {
      if (e.keyCode === 10009 || e.keyCode === 461 || e.key === 'BrowserBack') {
        e.preventDefault();
        e.stopPropagation();
        fireGoBack();
      }
    }, true);
    if (window.tizen) {
      window.addEventListener('tizenhwkey', function (e) {
        if (e.keyName === 'Back' || e.keyName === 'back' || e.keyName === 'Return') {
          e.preventDefault();
          fireGoBack();
        }
      }, true);
    }

    // 3. TRAMPA UNIVERSAL PARA EL BOTÓN ATRÁS (HISTORY API)
    try {
      window.history.pushState({
        noBackExitsApp: true
      }, '');
      window.addEventListener('popstate', function () {
        try {
          window.history.pushState({
            noBackExitsApp: true
          }, '');
        } catch (err) {
          // Ignorar
        }
        fireGoBack();
      });
    } catch (err) {
      // Ignorar en entornos file:// restringidos
    }
    var appInstance = Launch(App, appSettings, platformSettings, appData);
    window.__ZAPPING_BOOTED__ = true;
    var bootDiag = document.getElementById('zapping-boot-diag');
    if (bootDiag && bootDiag.parentNode) {
      bootDiag.parentNode.removeChild(bootDiag);
    }
    return appInstance;
  }

  var AppWeb = /*#__PURE__*/function (_WebPlugin) {
    function AppWeb() {
      var _this;
      _classCallCheck(this, AppWeb);
      _this = _callSuper(this, AppWeb);
      _this.handleVisibilityChange = function () {
        var data = {
          isActive: document.hidden !== true
        };
        _this.notifyListeners('appStateChange', data);
        if (document.hidden) {
          _this.notifyListeners('pause', null);
        } else {
          _this.notifyListeners('resume', null);
        }
      };
      document.addEventListener('visibilitychange', _this.handleVisibilityChange, false);
      return _this;
    }
    _inherits(AppWeb, _WebPlugin);
    return _createClass(AppWeb, [{
      key: "exitApp",
      value: function exitApp() {
        throw this.unimplemented('Not implemented on web.');
      }
    }, {
      key: "getInfo",
      value: function () {
        var _getInfo = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
          return _regenerator().w(function (_context) {
            while (1) switch (_context.n) {
              case 0:
                throw this.unimplemented('Not implemented on web.');
              case 1:
                return _context.a(2);
            }
          }, _callee, this);
        }));
        function getInfo() {
          return _getInfo.apply(this, arguments);
        }
        return getInfo;
      }()
    }, {
      key: "getLaunchUrl",
      value: function () {
        var _getLaunchUrl = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
          return _regenerator().w(function (_context2) {
            while (1) switch (_context2.n) {
              case 0:
                return _context2.a(2, {
                  url: ''
                });
            }
          }, _callee2);
        }));
        function getLaunchUrl() {
          return _getLaunchUrl.apply(this, arguments);
        }
        return getLaunchUrl;
      }()
    }, {
      key: "getState",
      value: function () {
        var _getState = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
          return _regenerator().w(function (_context3) {
            while (1) switch (_context3.n) {
              case 0:
                return _context3.a(2, {
                  isActive: document.hidden !== true
                });
            }
          }, _callee3);
        }));
        function getState() {
          return _getState.apply(this, arguments);
        }
        return getState;
      }()
    }, {
      key: "minimizeApp",
      value: function () {
        var _minimizeApp = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4() {
          return _regenerator().w(function (_context4) {
            while (1) switch (_context4.n) {
              case 0:
                throw this.unimplemented('Not implemented on web.');
              case 1:
                return _context4.a(2);
            }
          }, _callee4, this);
        }));
        function minimizeApp() {
          return _minimizeApp.apply(this, arguments);
        }
        return minimizeApp;
      }()
    }]);
  }(WebPlugin);

  var web = /*#__PURE__*/Object.freeze({
    __proto__: null,
    AppWeb: AppWeb
  });

  return index;

})();
//# sourceMappingURL=appBundle.es5.js.map
