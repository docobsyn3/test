(() => {
    var __webpack_modules__ = {
        455: function(module) {
            /*!
* sweetalert2 v11.10.1
* Released under the MIT License.
*/
            (function(global, factory) {
                true ? module.exports = factory() : 0;
            })(0, (function() {
                "use strict";
                function _iterableToArrayLimit(r, l) {
                    var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
                    if (null != t) {
                        var e, n, i, u, a = [], f = !0, o = !1;
                        try {
                            if (i = (t = t.call(r)).next, 0 === l) {
                                if (Object(t) !== t) return;
                                f = !1;
                            } else for (;!(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0) ;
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
                function _typeof(o) {
                    "@babel/helpers - typeof";
                    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
                        return typeof o;
                    } : function(o) {
                        return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
                    }, _typeof(o);
                }
                function _classCallCheck(instance, Constructor) {
                    if (!(instance instanceof Constructor)) throw new TypeError("Cannot call a class as a function");
                }
                function _defineProperties(target, props) {
                    for (var i = 0; i < props.length; i++) {
                        var descriptor = props[i];
                        descriptor.enumerable = descriptor.enumerable || false;
                        descriptor.configurable = true;
                        if ("value" in descriptor) descriptor.writable = true;
                        Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor);
                    }
                }
                function _createClass(Constructor, protoProps, staticProps) {
                    if (protoProps) _defineProperties(Constructor.prototype, protoProps);
                    if (staticProps) _defineProperties(Constructor, staticProps);
                    Object.defineProperty(Constructor, "prototype", {
                        writable: false
                    });
                    return Constructor;
                }
                function _inherits(subClass, superClass) {
                    if (typeof superClass !== "function" && superClass !== null) throw new TypeError("Super expression must either be null or a function");
                    subClass.prototype = Object.create(superClass && superClass.prototype, {
                        constructor: {
                            value: subClass,
                            writable: true,
                            configurable: true
                        }
                    });
                    Object.defineProperty(subClass, "prototype", {
                        writable: false
                    });
                    if (superClass) _setPrototypeOf(subClass, superClass);
                }
                function _getPrototypeOf(o) {
                    _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function _getPrototypeOf(o) {
                        return o.__proto__ || Object.getPrototypeOf(o);
                    };
                    return _getPrototypeOf(o);
                }
                function _setPrototypeOf(o, p) {
                    _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) {
                        o.__proto__ = p;
                        return o;
                    };
                    return _setPrototypeOf(o, p);
                }
                function _isNativeReflectConstruct() {
                    if (typeof Reflect === "undefined" || !Reflect.construct) return false;
                    if (Reflect.construct.sham) return false;
                    if (typeof Proxy === "function") return true;
                    try {
                        Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {})));
                        return true;
                    } catch (e) {
                        return false;
                    }
                }
                function _construct(Parent, args, Class) {
                    if (_isNativeReflectConstruct()) _construct = Reflect.construct.bind(); else _construct = function _construct(Parent, args, Class) {
                        var a = [ null ];
                        a.push.apply(a, args);
                        var Constructor = Function.bind.apply(Parent, a);
                        var instance = new Constructor;
                        if (Class) _setPrototypeOf(instance, Class.prototype);
                        return instance;
                    };
                    return _construct.apply(null, arguments);
                }
                function _assertThisInitialized(self) {
                    if (self === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                    return self;
                }
                function _possibleConstructorReturn(self, call) {
                    if (call && (typeof call === "object" || typeof call === "function")) return call; else if (call !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
                    return _assertThisInitialized(self);
                }
                function _createSuper(Derived) {
                    var hasNativeReflectConstruct = _isNativeReflectConstruct();
                    return function _createSuperInternal() {
                        var result, Super = _getPrototypeOf(Derived);
                        if (hasNativeReflectConstruct) {
                            var NewTarget = _getPrototypeOf(this).constructor;
                            result = Reflect.construct(Super, arguments, NewTarget);
                        } else result = Super.apply(this, arguments);
                        return _possibleConstructorReturn(this, result);
                    };
                }
                function _superPropBase(object, property) {
                    while (!Object.prototype.hasOwnProperty.call(object, property)) {
                        object = _getPrototypeOf(object);
                        if (object === null) break;
                    }
                    return object;
                }
                function _get() {
                    if (typeof Reflect !== "undefined" && Reflect.get) _get = Reflect.get.bind(); else _get = function _get(target, property, receiver) {
                        var base = _superPropBase(target, property);
                        if (!base) return;
                        var desc = Object.getOwnPropertyDescriptor(base, property);
                        if (desc.get) return desc.get.call(arguments.length < 3 ? target : receiver);
                        return desc.value;
                    };
                    return _get.apply(this, arguments);
                }
                function _slicedToArray(arr, i) {
                    return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest();
                }
                function _toConsumableArray(arr) {
                    return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread();
                }
                function _arrayWithoutHoles(arr) {
                    if (Array.isArray(arr)) return _arrayLikeToArray(arr);
                }
                function _arrayWithHoles(arr) {
                    if (Array.isArray(arr)) return arr;
                }
                function _iterableToArray(iter) {
                    if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter);
                }
                function _unsupportedIterableToArray(o, minLen) {
                    if (!o) return;
                    if (typeof o === "string") return _arrayLikeToArray(o, minLen);
                    var n = Object.prototype.toString.call(o).slice(8, -1);
                    if (n === "Object" && o.constructor) n = o.constructor.name;
                    if (n === "Map" || n === "Set") return Array.from(o);
                    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen);
                }
                function _arrayLikeToArray(arr, len) {
                    if (len == null || len > arr.length) len = arr.length;
                    for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i];
                    return arr2;
                }
                function _nonIterableSpread() {
                    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
                }
                function _nonIterableRest() {
                    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
                }
                function _toPrimitive(input, hint) {
                    if (typeof input !== "object" || input === null) return input;
                    var prim = input[Symbol.toPrimitive];
                    if (prim !== void 0) {
                        var res = prim.call(input, hint || "default");
                        if (typeof res !== "object") return res;
                        throw new TypeError("@@toPrimitive must return a primitive value.");
                    }
                    return (hint === "string" ? String : Number)(input);
                }
                function _toPropertyKey(arg) {
                    var key = _toPrimitive(arg, "string");
                    return typeof key === "symbol" ? key : String(key);
                }
                function _classPrivateFieldGet(receiver, privateMap) {
                    var descriptor = _classExtractFieldDescriptor(receiver, privateMap, "get");
                    return _classApplyDescriptorGet(receiver, descriptor);
                }
                function _classPrivateFieldSet(receiver, privateMap, value) {
                    var descriptor = _classExtractFieldDescriptor(receiver, privateMap, "set");
                    _classApplyDescriptorSet(receiver, descriptor, value);
                    return value;
                }
                function _classExtractFieldDescriptor(receiver, privateMap, action) {
                    if (!privateMap.has(receiver)) throw new TypeError("attempted to " + action + " private field on non-instance");
                    return privateMap.get(receiver);
                }
                function _classApplyDescriptorGet(receiver, descriptor) {
                    if (descriptor.get) return descriptor.get.call(receiver);
                    return descriptor.value;
                }
                function _classApplyDescriptorSet(receiver, descriptor, value) {
                    if (descriptor.set) descriptor.set.call(receiver, value); else {
                        if (!descriptor.writable) throw new TypeError("attempted to set read only private field");
                        descriptor.value = value;
                    }
                }
                function _checkPrivateRedeclaration(obj, privateCollection) {
                    if (privateCollection.has(obj)) throw new TypeError("Cannot initialize the same private elements twice on an object");
                }
                function _classPrivateFieldInitSpec(obj, privateMap, value) {
                    _checkPrivateRedeclaration(obj, privateMap);
                    privateMap.set(obj, value);
                }
                var RESTORE_FOCUS_TIMEOUT = 100;
                var globalState = {};
                var focusPreviousActiveElement = function focusPreviousActiveElement() {
                    if (globalState.previousActiveElement instanceof HTMLElement) {
                        globalState.previousActiveElement.focus();
                        globalState.previousActiveElement = null;
                    } else if (document.body) document.body.focus();
                };
                var restoreActiveElement = function restoreActiveElement(returnFocus) {
                    return new Promise((function(resolve) {
                        if (!returnFocus) return resolve();
                        var x = window.scrollX;
                        var y = window.scrollY;
                        globalState.restoreFocusTimeout = setTimeout((function() {
                            focusPreviousActiveElement();
                            resolve();
                        }), RESTORE_FOCUS_TIMEOUT);
                        window.scrollTo(x, y);
                    }));
                };
                var swalPrefix = "swal2-";
                var classNames = [ "container", "shown", "height-auto", "iosfix", "popup", "modal", "no-backdrop", "no-transition", "toast", "toast-shown", "show", "hide", "close", "title", "html-container", "actions", "confirm", "deny", "cancel", "default-outline", "footer", "icon", "icon-content", "image", "input", "file", "range", "select", "radio", "checkbox", "label", "textarea", "inputerror", "input-label", "validation-message", "progress-steps", "active-progress-step", "progress-step", "progress-step-line", "loader", "loading", "styled", "top", "top-start", "top-end", "top-left", "top-right", "center", "center-start", "center-end", "center-left", "center-right", "bottom", "bottom-start", "bottom-end", "bottom-left", "bottom-right", "grow-row", "grow-column", "grow-fullscreen", "rtl", "timer-progress-bar", "timer-progress-bar-container", "scrollbar-measure", "icon-success", "icon-warning", "icon-info", "icon-question", "icon-error" ];
                var swalClasses = classNames.reduce((function(acc, className) {
                    acc[className] = swalPrefix + className;
                    return acc;
                }), {});
                var icons = [ "success", "warning", "info", "question", "error" ];
                var iconTypes = icons.reduce((function(acc, icon) {
                    acc[icon] = swalPrefix + icon;
                    return acc;
                }), {});
                var consolePrefix = "SweetAlert2:";
                var capitalizeFirstLetter = function capitalizeFirstLetter(str) {
                    return str.charAt(0).toUpperCase() + str.slice(1);
                };
                var warn = function warn(message) {
                    console.warn("".concat(consolePrefix, " ").concat(_typeof(message) === "object" ? message.join(" ") : message));
                };
                var error = function error(message) {
                    console.error("".concat(consolePrefix, " ").concat(message));
                };
                var previousWarnOnceMessages = [];
                var warnOnce = function warnOnce(message) {
                    if (!previousWarnOnceMessages.includes(message)) {
                        previousWarnOnceMessages.push(message);
                        warn(message);
                    }
                };
                var warnAboutDeprecation = function warnAboutDeprecation(deprecatedParam, useInstead) {
                    warnOnce('"'.concat(deprecatedParam, '" is deprecated and will be removed in the next major release. Please use "').concat(useInstead, '" instead.'));
                };
                var callIfFunction = function callIfFunction(arg) {
                    return typeof arg === "function" ? arg() : arg;
                };
                var hasToPromiseFn = function hasToPromiseFn(arg) {
                    return arg && typeof arg.toPromise === "function";
                };
                var asPromise = function asPromise(arg) {
                    return hasToPromiseFn(arg) ? arg.toPromise() : Promise.resolve(arg);
                };
                var isPromise = function isPromise(arg) {
                    return arg && Promise.resolve(arg) === arg;
                };
                var getContainer = function getContainer() {
                    return document.body.querySelector(".".concat(swalClasses.container));
                };
                var elementBySelector = function elementBySelector(selectorString) {
                    var container = getContainer();
                    return container ? container.querySelector(selectorString) : null;
                };
                var elementByClass = function elementByClass(className) {
                    return elementBySelector(".".concat(className));
                };
                var getPopup = function getPopup() {
                    return elementByClass(swalClasses.popup);
                };
                var getIcon = function getIcon() {
                    return elementByClass(swalClasses.icon);
                };
                var getIconContent = function getIconContent() {
                    return elementByClass(swalClasses["icon-content"]);
                };
                var getTitle = function getTitle() {
                    return elementByClass(swalClasses.title);
                };
                var getHtmlContainer = function getHtmlContainer() {
                    return elementByClass(swalClasses["html-container"]);
                };
                var getImage = function getImage() {
                    return elementByClass(swalClasses.image);
                };
                var getProgressSteps = function getProgressSteps() {
                    return elementByClass(swalClasses["progress-steps"]);
                };
                var getValidationMessage = function getValidationMessage() {
                    return elementByClass(swalClasses["validation-message"]);
                };
                var getConfirmButton = function getConfirmButton() {
                    return elementBySelector(".".concat(swalClasses.actions, " .").concat(swalClasses.confirm));
                };
                var getCancelButton = function getCancelButton() {
                    return elementBySelector(".".concat(swalClasses.actions, " .").concat(swalClasses.cancel));
                };
                var getDenyButton = function getDenyButton() {
                    return elementBySelector(".".concat(swalClasses.actions, " .").concat(swalClasses.deny));
                };
                var getInputLabel = function getInputLabel() {
                    return elementByClass(swalClasses["input-label"]);
                };
                var getLoader = function getLoader() {
                    return elementBySelector(".".concat(swalClasses.loader));
                };
                var getActions = function getActions() {
                    return elementByClass(swalClasses.actions);
                };
                var getFooter = function getFooter() {
                    return elementByClass(swalClasses.footer);
                };
                var getTimerProgressBar = function getTimerProgressBar() {
                    return elementByClass(swalClasses["timer-progress-bar"]);
                };
                var getCloseButton = function getCloseButton() {
                    return elementByClass(swalClasses.close);
                };
                var focusable = '\n  a[href],\n  area[href],\n  input:not([disabled]),\n  select:not([disabled]),\n  textarea:not([disabled]),\n  button:not([disabled]),\n  iframe,\n  object,\n  embed,\n  [tabindex="0"],\n  [contenteditable],\n  audio[controls],\n  video[controls],\n  summary\n';
                var getFocusableElements = function getFocusableElements() {
                    var popup = getPopup();
                    if (!popup) return [];
                    var focusableElementsWithTabindex = popup.querySelectorAll('[tabindex]:not([tabindex="-1"]):not([tabindex="0"])');
                    var focusableElementsWithTabindexSorted = Array.from(focusableElementsWithTabindex).sort((function(a, b) {
                        var tabindexA = parseInt(a.getAttribute("tabindex") || "0");
                        var tabindexB = parseInt(b.getAttribute("tabindex") || "0");
                        if (tabindexA > tabindexB) return 1; else if (tabindexA < tabindexB) return -1;
                        return 0;
                    }));
                    var otherFocusableElements = popup.querySelectorAll(focusable);
                    var otherFocusableElementsFiltered = Array.from(otherFocusableElements).filter((function(el) {
                        return el.getAttribute("tabindex") !== "-1";
                    }));
                    return _toConsumableArray(new Set(focusableElementsWithTabindexSorted.concat(otherFocusableElementsFiltered))).filter((function(el) {
                        return isVisible$1(el);
                    }));
                };
                var isModal = function isModal() {
                    return hasClass(document.body, swalClasses.shown) && !hasClass(document.body, swalClasses["toast-shown"]) && !hasClass(document.body, swalClasses["no-backdrop"]);
                };
                var isToast = function isToast() {
                    var popup = getPopup();
                    if (!popup) return false;
                    return hasClass(popup, swalClasses.toast);
                };
                var isLoading = function isLoading() {
                    var popup = getPopup();
                    if (!popup) return false;
                    return popup.hasAttribute("data-loading");
                };
                var setInnerHtml = function setInnerHtml(elem, html) {
                    elem.textContent = "";
                    if (html) {
                        var parser = new DOMParser;
                        var parsed = parser.parseFromString(html, "text/html");
                        var head = parsed.querySelector("head");
                        head && Array.from(head.childNodes).forEach((function(child) {
                            elem.appendChild(child);
                        }));
                        var body = parsed.querySelector("body");
                        body && Array.from(body.childNodes).forEach((function(child) {
                            if (child instanceof HTMLVideoElement || child instanceof HTMLAudioElement) elem.appendChild(child.cloneNode(true)); else elem.appendChild(child);
                        }));
                    }
                };
                var hasClass = function hasClass(elem, className) {
                    if (!className) return false;
                    var classList = className.split(/\s+/);
                    for (var i = 0; i < classList.length; i++) if (!elem.classList.contains(classList[i])) return false;
                    return true;
                };
                var removeCustomClasses = function removeCustomClasses(elem, params) {
                    Array.from(elem.classList).forEach((function(className) {
                        if (!Object.values(swalClasses).includes(className) && !Object.values(iconTypes).includes(className) && !Object.values(params.showClass || {}).includes(className)) elem.classList.remove(className);
                    }));
                };
                var applyCustomClass = function applyCustomClass(elem, params, className) {
                    removeCustomClasses(elem, params);
                    if (params.customClass && params.customClass[className]) {
                        if (typeof params.customClass[className] !== "string" && !params.customClass[className].forEach) {
                            warn("Invalid type of customClass.".concat(className, '! Expected string or iterable object, got "').concat(_typeof(params.customClass[className]), '"'));
                            return;
                        }
                        addClass(elem, params.customClass[className]);
                    }
                };
                var getInput$1 = function getInput(popup, inputClass) {
                    if (!inputClass) return null;
                    switch (inputClass) {
                      case "select":
                      case "textarea":
                      case "file":
                        return popup.querySelector(".".concat(swalClasses.popup, " > .").concat(swalClasses[inputClass]));

                      case "checkbox":
                        return popup.querySelector(".".concat(swalClasses.popup, " > .").concat(swalClasses.checkbox, " input"));

                      case "radio":
                        return popup.querySelector(".".concat(swalClasses.popup, " > .").concat(swalClasses.radio, " input:checked")) || popup.querySelector(".".concat(swalClasses.popup, " > .").concat(swalClasses.radio, " input:first-child"));

                      case "range":
                        return popup.querySelector(".".concat(swalClasses.popup, " > .").concat(swalClasses.range, " input"));

                      default:
                        return popup.querySelector(".".concat(swalClasses.popup, " > .").concat(swalClasses.input));
                    }
                };
                var focusInput = function focusInput(input) {
                    input.focus();
                    if (input.type !== "file") {
                        var val = input.value;
                        input.value = "";
                        input.value = val;
                    }
                };
                var toggleClass = function toggleClass(target, classList, condition) {
                    if (!target || !classList) return;
                    if (typeof classList === "string") classList = classList.split(/\s+/).filter(Boolean);
                    classList.forEach((function(className) {
                        if (Array.isArray(target)) target.forEach((function(elem) {
                            condition ? elem.classList.add(className) : elem.classList.remove(className);
                        })); else condition ? target.classList.add(className) : target.classList.remove(className);
                    }));
                };
                var addClass = function addClass(target, classList) {
                    toggleClass(target, classList, true);
                };
                var removeClass = function removeClass(target, classList) {
                    toggleClass(target, classList, false);
                };
                var getDirectChildByClass = function getDirectChildByClass(elem, className) {
                    var children = Array.from(elem.children);
                    for (var i = 0; i < children.length; i++) {
                        var child = children[i];
                        if (child instanceof HTMLElement && hasClass(child, className)) return child;
                    }
                };
                var applyNumericalStyle = function applyNumericalStyle(elem, property, value) {
                    if (value === "".concat(parseInt(value))) value = parseInt(value);
                    if (value || parseInt(value) === 0) elem.style[property] = typeof value === "number" ? "".concat(value, "px") : value; else elem.style.removeProperty(property);
                };
                var show = function show(elem) {
                    var display = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "flex";
                    elem && (elem.style.display = display);
                };
                var hide = function hide(elem) {
                    elem && (elem.style.display = "none");
                };
                var showWhenInnerHtmlPresent = function showWhenInnerHtmlPresent(elem) {
                    var display = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "block";
                    if (!elem) return;
                    new MutationObserver((function() {
                        toggle(elem, elem.innerHTML, display);
                    })).observe(elem, {
                        childList: true,
                        subtree: true
                    });
                };
                var setStyle = function setStyle(parent, selector, property, value) {
                    var el = parent.querySelector(selector);
                    if (el) el.style[property] = value;
                };
                var toggle = function toggle(elem, condition) {
                    var display = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "flex";
                    condition ? show(elem, display) : hide(elem);
                };
                var isVisible$1 = function isVisible(elem) {
                    return !!(elem && (elem.offsetWidth || elem.offsetHeight || elem.getClientRects().length));
                };
                var allButtonsAreHidden = function allButtonsAreHidden() {
                    return !isVisible$1(getConfirmButton()) && !isVisible$1(getDenyButton()) && !isVisible$1(getCancelButton());
                };
                var isScrollable = function isScrollable(elem) {
                    return !!(elem.scrollHeight > elem.clientHeight);
                };
                var hasCssAnimation = function hasCssAnimation(elem) {
                    var style = window.getComputedStyle(elem);
                    var animDuration = parseFloat(style.getPropertyValue("animation-duration") || "0");
                    var transDuration = parseFloat(style.getPropertyValue("transition-duration") || "0");
                    return animDuration > 0 || transDuration > 0;
                };
                var animateTimerProgressBar = function animateTimerProgressBar(timer) {
                    var reset = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
                    var timerProgressBar = getTimerProgressBar();
                    if (!timerProgressBar) return;
                    if (isVisible$1(timerProgressBar)) {
                        if (reset) {
                            timerProgressBar.style.transition = "none";
                            timerProgressBar.style.width = "100%";
                        }
                        setTimeout((function() {
                            timerProgressBar.style.transition = "width ".concat(timer / 1e3, "s linear");
                            timerProgressBar.style.width = "0%";
                        }), 10);
                    }
                };
                var stopTimerProgressBar = function stopTimerProgressBar() {
                    var timerProgressBar = getTimerProgressBar();
                    if (!timerProgressBar) return;
                    var timerProgressBarWidth = parseInt(window.getComputedStyle(timerProgressBar).width);
                    timerProgressBar.style.removeProperty("transition");
                    timerProgressBar.style.width = "100%";
                    var timerProgressBarFullWidth = parseInt(window.getComputedStyle(timerProgressBar).width);
                    var timerProgressBarPercent = timerProgressBarWidth / timerProgressBarFullWidth * 100;
                    timerProgressBar.style.width = "".concat(timerProgressBarPercent, "%");
                };
                var isNodeEnv = function isNodeEnv() {
                    return typeof window === "undefined" || typeof document === "undefined";
                };
                var sweetHTML = '\n <div aria-labelledby="'.concat(swalClasses.title, '" aria-describedby="').concat(swalClasses["html-container"], '" class="').concat(swalClasses.popup, '" tabindex="-1">\n   <button type="button" class="').concat(swalClasses.close, '"></button>\n   <ul class="').concat(swalClasses["progress-steps"], '"></ul>\n   <div class="').concat(swalClasses.icon, '"></div>\n   <img class="').concat(swalClasses.image, '" />\n   <h2 class="').concat(swalClasses.title, '" id="').concat(swalClasses.title, '"></h2>\n   <div class="').concat(swalClasses["html-container"], '" id="').concat(swalClasses["html-container"], '"></div>\n   <input class="').concat(swalClasses.input, '" id="').concat(swalClasses.input, '" />\n   <input type="file" class="').concat(swalClasses.file, '" />\n   <div class="').concat(swalClasses.range, '">\n     <input type="range" />\n     <output></output>\n   </div>\n   <select class="').concat(swalClasses.select, '" id="').concat(swalClasses.select, '"></select>\n   <div class="').concat(swalClasses.radio, '"></div>\n   <label class="').concat(swalClasses.checkbox, '">\n     <input type="checkbox" id="').concat(swalClasses.checkbox, '" />\n     <span class="').concat(swalClasses.label, '"></span>\n   </label>\n   <textarea class="').concat(swalClasses.textarea, '" id="').concat(swalClasses.textarea, '"></textarea>\n   <div class="').concat(swalClasses["validation-message"], '" id="').concat(swalClasses["validation-message"], '"></div>\n   <div class="').concat(swalClasses.actions, '">\n     <div class="').concat(swalClasses.loader, '"></div>\n     <button type="button" class="').concat(swalClasses.confirm, '"></button>\n     <button type="button" class="').concat(swalClasses.deny, '"></button>\n     <button type="button" class="').concat(swalClasses.cancel, '"></button>\n   </div>\n   <div class="').concat(swalClasses.footer, '"></div>\n   <div class="').concat(swalClasses["timer-progress-bar-container"], '">\n     <div class="').concat(swalClasses["timer-progress-bar"], '"></div>\n   </div>\n </div>\n').replace(/(^|\n)\s*/g, "");
                var resetOldContainer = function resetOldContainer() {
                    var oldContainer = getContainer();
                    if (!oldContainer) return false;
                    oldContainer.remove();
                    removeClass([ document.documentElement, document.body ], [ swalClasses["no-backdrop"], swalClasses["toast-shown"], swalClasses["has-column"] ]);
                    return true;
                };
                var resetValidationMessage$1 = function resetValidationMessage() {
                    globalState.currentInstance.resetValidationMessage();
                };
                var addInputChangeListeners = function addInputChangeListeners() {
                    var popup = getPopup();
                    var input = getDirectChildByClass(popup, swalClasses.input);
                    var file = getDirectChildByClass(popup, swalClasses.file);
                    var range = popup.querySelector(".".concat(swalClasses.range, " input"));
                    var rangeOutput = popup.querySelector(".".concat(swalClasses.range, " output"));
                    var select = getDirectChildByClass(popup, swalClasses.select);
                    var checkbox = popup.querySelector(".".concat(swalClasses.checkbox, " input"));
                    var textarea = getDirectChildByClass(popup, swalClasses.textarea);
                    input.oninput = resetValidationMessage$1;
                    file.onchange = resetValidationMessage$1;
                    select.onchange = resetValidationMessage$1;
                    checkbox.onchange = resetValidationMessage$1;
                    textarea.oninput = resetValidationMessage$1;
                    range.oninput = function() {
                        resetValidationMessage$1();
                        rangeOutput.value = range.value;
                    };
                    range.onchange = function() {
                        resetValidationMessage$1();
                        rangeOutput.value = range.value;
                    };
                };
                var getTarget = function getTarget(target) {
                    return typeof target === "string" ? document.querySelector(target) : target;
                };
                var setupAccessibility = function setupAccessibility(params) {
                    var popup = getPopup();
                    popup.setAttribute("role", params.toast ? "alert" : "dialog");
                    popup.setAttribute("aria-live", params.toast ? "polite" : "assertive");
                    if (!params.toast) popup.setAttribute("aria-modal", "true");
                };
                var setupRTL = function setupRTL(targetElement) {
                    if (window.getComputedStyle(targetElement).direction === "rtl") addClass(getContainer(), swalClasses.rtl);
                };
                var init = function init(params) {
                    var oldContainerExisted = resetOldContainer();
                    if (isNodeEnv()) {
                        error("SweetAlert2 requires document to initialize");
                        return;
                    }
                    var container = document.createElement("div");
                    container.className = swalClasses.container;
                    if (oldContainerExisted) addClass(container, swalClasses["no-transition"]);
                    setInnerHtml(container, sweetHTML);
                    var targetElement = getTarget(params.target);
                    targetElement.appendChild(container);
                    setupAccessibility(params);
                    setupRTL(targetElement);
                    addInputChangeListeners();
                };
                var parseHtmlToContainer = function parseHtmlToContainer(param, target) {
                    if (param instanceof HTMLElement) target.appendChild(param); else if (_typeof(param) === "object") handleObject(param, target); else if (param) setInnerHtml(target, param);
                };
                var handleObject = function handleObject(param, target) {
                    if (param.jquery) handleJqueryElem(target, param); else setInnerHtml(target, param.toString());
                };
                var handleJqueryElem = function handleJqueryElem(target, elem) {
                    target.textContent = "";
                    if (0 in elem) for (var i = 0; i in elem; i++) target.appendChild(elem[i].cloneNode(true)); else target.appendChild(elem.cloneNode(true));
                };
                var animationEndEvent = function() {
                    if (isNodeEnv()) return false;
                    var testEl = document.createElement("div");
                    if (typeof testEl.style.webkitAnimation !== "undefined") return "webkitAnimationEnd";
                    if (typeof testEl.style.animation !== "undefined") return "animationend";
                    return false;
                }();
                var renderActions = function renderActions(instance, params) {
                    var actions = getActions();
                    var loader = getLoader();
                    if (!actions || !loader) return;
                    if (!params.showConfirmButton && !params.showDenyButton && !params.showCancelButton) hide(actions); else show(actions);
                    applyCustomClass(actions, params, "actions");
                    renderButtons(actions, loader, params);
                    setInnerHtml(loader, params.loaderHtml || "");
                    applyCustomClass(loader, params, "loader");
                };
                function renderButtons(actions, loader, params) {
                    var confirmButton = getConfirmButton();
                    var denyButton = getDenyButton();
                    var cancelButton = getCancelButton();
                    if (!confirmButton || !denyButton || !cancelButton) return;
                    renderButton(confirmButton, "confirm", params);
                    renderButton(denyButton, "deny", params);
                    renderButton(cancelButton, "cancel", params);
                    handleButtonsStyling(confirmButton, denyButton, cancelButton, params);
                    if (params.reverseButtons) if (params.toast) {
                        actions.insertBefore(cancelButton, confirmButton);
                        actions.insertBefore(denyButton, confirmButton);
                    } else {
                        actions.insertBefore(cancelButton, loader);
                        actions.insertBefore(denyButton, loader);
                        actions.insertBefore(confirmButton, loader);
                    }
                }
                function handleButtonsStyling(confirmButton, denyButton, cancelButton, params) {
                    if (!params.buttonsStyling) {
                        removeClass([ confirmButton, denyButton, cancelButton ], swalClasses.styled);
                        return;
                    }
                    addClass([ confirmButton, denyButton, cancelButton ], swalClasses.styled);
                    if (params.confirmButtonColor) {
                        confirmButton.style.backgroundColor = params.confirmButtonColor;
                        addClass(confirmButton, swalClasses["default-outline"]);
                    }
                    if (params.denyButtonColor) {
                        denyButton.style.backgroundColor = params.denyButtonColor;
                        addClass(denyButton, swalClasses["default-outline"]);
                    }
                    if (params.cancelButtonColor) {
                        cancelButton.style.backgroundColor = params.cancelButtonColor;
                        addClass(cancelButton, swalClasses["default-outline"]);
                    }
                }
                function renderButton(button, buttonType, params) {
                    var buttonName = capitalizeFirstLetter(buttonType);
                    toggle(button, params["show".concat(buttonName, "Button")], "inline-block");
                    setInnerHtml(button, params["".concat(buttonType, "ButtonText")] || "");
                    button.setAttribute("aria-label", params["".concat(buttonType, "ButtonAriaLabel")] || "");
                    button.className = swalClasses[buttonType];
                    applyCustomClass(button, params, "".concat(buttonType, "Button"));
                }
                var renderCloseButton = function renderCloseButton(instance, params) {
                    var closeButton = getCloseButton();
                    if (!closeButton) return;
                    setInnerHtml(closeButton, params.closeButtonHtml || "");
                    applyCustomClass(closeButton, params, "closeButton");
                    toggle(closeButton, params.showCloseButton);
                    closeButton.setAttribute("aria-label", params.closeButtonAriaLabel || "");
                };
                var renderContainer = function renderContainer(instance, params) {
                    var container = getContainer();
                    if (!container) return;
                    handleBackdropParam(container, params.backdrop);
                    handlePositionParam(container, params.position);
                    handleGrowParam(container, params.grow);
                    applyCustomClass(container, params, "container");
                };
                function handleBackdropParam(container, backdrop) {
                    if (typeof backdrop === "string") container.style.background = backdrop; else if (!backdrop) addClass([ document.documentElement, document.body ], swalClasses["no-backdrop"]);
                }
                function handlePositionParam(container, position) {
                    if (!position) return;
                    if (position in swalClasses) addClass(container, swalClasses[position]); else {
                        warn('The "position" parameter is not valid, defaulting to "center"');
                        addClass(container, swalClasses.center);
                    }
                }
                function handleGrowParam(container, grow) {
                    if (!grow) return;
                    addClass(container, swalClasses["grow-".concat(grow)]);
                }
                var privateProps = {
                    innerParams: new WeakMap,
                    domCache: new WeakMap
                };
                var inputClasses = [ "input", "file", "range", "select", "radio", "checkbox", "textarea" ];
                var renderInput = function renderInput(instance, params) {
                    var popup = getPopup();
                    if (!popup) return;
                    var innerParams = privateProps.innerParams.get(instance);
                    var rerender = !innerParams || params.input !== innerParams.input;
                    inputClasses.forEach((function(inputClass) {
                        var inputContainer = getDirectChildByClass(popup, swalClasses[inputClass]);
                        if (!inputContainer) return;
                        setAttributes(inputClass, params.inputAttributes);
                        inputContainer.className = swalClasses[inputClass];
                        if (rerender) hide(inputContainer);
                    }));
                    if (params.input) {
                        if (rerender) showInput(params);
                        setCustomClass(params);
                    }
                };
                var showInput = function showInput(params) {
                    if (!params.input) return;
                    if (!renderInputType[params.input]) {
                        error("Unexpected type of input! Expected ".concat(Object.keys(renderInputType).join(" | "), ', got "').concat(params.input, '"'));
                        return;
                    }
                    var inputContainer = getInputContainer(params.input);
                    var input = renderInputType[params.input](inputContainer, params);
                    show(inputContainer);
                    if (params.inputAutoFocus) setTimeout((function() {
                        focusInput(input);
                    }));
                };
                var removeAttributes = function removeAttributes(input) {
                    for (var i = 0; i < input.attributes.length; i++) {
                        var attrName = input.attributes[i].name;
                        if (![ "id", "type", "value", "style" ].includes(attrName)) input.removeAttribute(attrName);
                    }
                };
                var setAttributes = function setAttributes(inputClass, inputAttributes) {
                    var input = getInput$1(getPopup(), inputClass);
                    if (!input) return;
                    removeAttributes(input);
                    for (var attr in inputAttributes) input.setAttribute(attr, inputAttributes[attr]);
                };
                var setCustomClass = function setCustomClass(params) {
                    var inputContainer = getInputContainer(params.input);
                    if (_typeof(params.customClass) === "object") addClass(inputContainer, params.customClass.input);
                };
                var setInputPlaceholder = function setInputPlaceholder(input, params) {
                    if (!input.placeholder || params.inputPlaceholder) input.placeholder = params.inputPlaceholder;
                };
                var setInputLabel = function setInputLabel(input, prependTo, params) {
                    if (params.inputLabel) {
                        var label = document.createElement("label");
                        var labelClass = swalClasses["input-label"];
                        label.setAttribute("for", input.id);
                        label.className = labelClass;
                        if (_typeof(params.customClass) === "object") addClass(label, params.customClass.inputLabel);
                        label.innerText = params.inputLabel;
                        prependTo.insertAdjacentElement("beforebegin", label);
                    }
                };
                var getInputContainer = function getInputContainer(inputType) {
                    return getDirectChildByClass(getPopup(), swalClasses[inputType] || swalClasses.input);
                };
                var checkAndSetInputValue = function checkAndSetInputValue(input, inputValue) {
                    if ([ "string", "number" ].includes(_typeof(inputValue))) input.value = "".concat(inputValue); else if (!isPromise(inputValue)) warn('Unexpected type of inputValue! Expected "string", "number" or "Promise", got "'.concat(_typeof(inputValue), '"'));
                };
                var renderInputType = {};
                renderInputType.text = renderInputType.email = renderInputType.password = renderInputType.number = renderInputType.tel = renderInputType.url = renderInputType.search = renderInputType.date = renderInputType["datetime-local"] = renderInputType.time = renderInputType.week = renderInputType.month = function(input, params) {
                    checkAndSetInputValue(input, params.inputValue);
                    setInputLabel(input, input, params);
                    setInputPlaceholder(input, params);
                    input.type = params.input;
                    return input;
                };
                renderInputType.file = function(input, params) {
                    setInputLabel(input, input, params);
                    setInputPlaceholder(input, params);
                    return input;
                };
                renderInputType.range = function(range, params) {
                    var rangeInput = range.querySelector("input");
                    var rangeOutput = range.querySelector("output");
                    checkAndSetInputValue(rangeInput, params.inputValue);
                    rangeInput.type = params.input;
                    checkAndSetInputValue(rangeOutput, params.inputValue);
                    setInputLabel(rangeInput, range, params);
                    return range;
                };
                renderInputType.select = function(select, params) {
                    select.textContent = "";
                    if (params.inputPlaceholder) {
                        var placeholder = document.createElement("option");
                        setInnerHtml(placeholder, params.inputPlaceholder);
                        placeholder.value = "";
                        placeholder.disabled = true;
                        placeholder.selected = true;
                        select.appendChild(placeholder);
                    }
                    setInputLabel(select, select, params);
                    return select;
                };
                renderInputType.radio = function(radio) {
                    radio.textContent = "";
                    return radio;
                };
                renderInputType.checkbox = function(checkboxContainer, params) {
                    var checkbox = getInput$1(getPopup(), "checkbox");
                    checkbox.value = "1";
                    checkbox.checked = Boolean(params.inputValue);
                    var label = checkboxContainer.querySelector("span");
                    setInnerHtml(label, params.inputPlaceholder);
                    return checkbox;
                };
                renderInputType.textarea = function(textarea, params) {
                    checkAndSetInputValue(textarea, params.inputValue);
                    setInputPlaceholder(textarea, params);
                    setInputLabel(textarea, textarea, params);
                    var getMargin = function getMargin(el) {
                        return parseInt(window.getComputedStyle(el).marginLeft) + parseInt(window.getComputedStyle(el).marginRight);
                    };
                    setTimeout((function() {
                        if ("MutationObserver" in window) {
                            var initialPopupWidth = parseInt(window.getComputedStyle(getPopup()).width);
                            var textareaResizeHandler = function textareaResizeHandler() {
                                if (!document.body.contains(textarea)) return;
                                var textareaWidth = textarea.offsetWidth + getMargin(textarea);
                                if (textareaWidth > initialPopupWidth) getPopup().style.width = "".concat(textareaWidth, "px"); else applyNumericalStyle(getPopup(), "width", params.width);
                            };
                            new MutationObserver(textareaResizeHandler).observe(textarea, {
                                attributes: true,
                                attributeFilter: [ "style" ]
                            });
                        }
                    }));
                    return textarea;
                };
                var renderContent = function renderContent(instance, params) {
                    var htmlContainer = getHtmlContainer();
                    if (!htmlContainer) return;
                    showWhenInnerHtmlPresent(htmlContainer);
                    applyCustomClass(htmlContainer, params, "htmlContainer");
                    if (params.html) {
                        parseHtmlToContainer(params.html, htmlContainer);
                        show(htmlContainer, "block");
                    } else if (params.text) {
                        htmlContainer.textContent = params.text;
                        show(htmlContainer, "block");
                    } else hide(htmlContainer);
                    renderInput(instance, params);
                };
                var renderFooter = function renderFooter(instance, params) {
                    var footer = getFooter();
                    if (!footer) return;
                    showWhenInnerHtmlPresent(footer);
                    toggle(footer, params.footer, "block");
                    if (params.footer) parseHtmlToContainer(params.footer, footer);
                    applyCustomClass(footer, params, "footer");
                };
                var renderIcon = function renderIcon(instance, params) {
                    var innerParams = privateProps.innerParams.get(instance);
                    var icon = getIcon();
                    if (!icon) return;
                    if (innerParams && params.icon === innerParams.icon) {
                        setContent(icon, params);
                        applyStyles(icon, params);
                        return;
                    }
                    if (!params.icon && !params.iconHtml) {
                        hide(icon);
                        return;
                    }
                    if (params.icon && Object.keys(iconTypes).indexOf(params.icon) === -1) {
                        error('Unknown icon! Expected "success", "error", "warning", "info" or "question", got "'.concat(params.icon, '"'));
                        hide(icon);
                        return;
                    }
                    show(icon);
                    setContent(icon, params);
                    applyStyles(icon, params);
                    addClass(icon, params.showClass && params.showClass.icon);
                };
                var applyStyles = function applyStyles(icon, params) {
                    for (var _i = 0, _Object$entries = Object.entries(iconTypes); _i < _Object$entries.length; _i++) {
                        var _Object$entries$_i = _slicedToArray(_Object$entries[_i], 2), iconType = _Object$entries$_i[0], iconClassName = _Object$entries$_i[1];
                        if (params.icon !== iconType) removeClass(icon, iconClassName);
                    }
                    addClass(icon, params.icon && iconTypes[params.icon]);
                    setColor(icon, params);
                    adjustSuccessIconBackgroundColor();
                    applyCustomClass(icon, params, "icon");
                };
                var adjustSuccessIconBackgroundColor = function adjustSuccessIconBackgroundColor() {
                    var popup = getPopup();
                    if (!popup) return;
                    var popupBackgroundColor = window.getComputedStyle(popup).getPropertyValue("background-color");
                    var successIconParts = popup.querySelectorAll("[class^=swal2-success-circular-line], .swal2-success-fix");
                    for (var i = 0; i < successIconParts.length; i++) successIconParts[i].style.backgroundColor = popupBackgroundColor;
                };
                var successIconHtml = '\n  <div class="swal2-success-circular-line-left"></div>\n  <span class="swal2-success-line-tip"></span> <span class="swal2-success-line-long"></span>\n  <div class="swal2-success-ring"></div> <div class="swal2-success-fix"></div>\n  <div class="swal2-success-circular-line-right"></div>\n';
                var errorIconHtml = '\n  <span class="swal2-x-mark">\n    <span class="swal2-x-mark-line-left"></span>\n    <span class="swal2-x-mark-line-right"></span>\n  </span>\n';
                var setContent = function setContent(icon, params) {
                    if (!params.icon && !params.iconHtml) return;
                    var oldContent = icon.innerHTML;
                    var newContent = "";
                    if (params.iconHtml) newContent = iconContent(params.iconHtml); else if (params.icon === "success") {
                        newContent = successIconHtml;
                        oldContent = oldContent.replace(/ style=".*?"/g, "");
                    } else if (params.icon === "error") newContent = errorIconHtml; else if (params.icon) {
                        var defaultIconHtml = {
                            question: "?",
                            warning: "!",
                            info: "i"
                        };
                        newContent = iconContent(defaultIconHtml[params.icon]);
                    }
                    if (oldContent.trim() !== newContent.trim()) setInnerHtml(icon, newContent);
                };
                var setColor = function setColor(icon, params) {
                    if (!params.iconColor) return;
                    icon.style.color = params.iconColor;
                    icon.style.borderColor = params.iconColor;
                    for (var _i2 = 0, _arr = [ ".swal2-success-line-tip", ".swal2-success-line-long", ".swal2-x-mark-line-left", ".swal2-x-mark-line-right" ]; _i2 < _arr.length; _i2++) {
                        var sel = _arr[_i2];
                        setStyle(icon, sel, "backgroundColor", params.iconColor);
                    }
                    setStyle(icon, ".swal2-success-ring", "borderColor", params.iconColor);
                };
                var iconContent = function iconContent(content) {
                    return '<div class="'.concat(swalClasses["icon-content"], '">').concat(content, "</div>");
                };
                var renderImage = function renderImage(instance, params) {
                    var image = getImage();
                    if (!image) return;
                    if (!params.imageUrl) {
                        hide(image);
                        return;
                    }
                    show(image, "");
                    image.setAttribute("src", params.imageUrl);
                    image.setAttribute("alt", params.imageAlt || "");
                    applyNumericalStyle(image, "width", params.imageWidth);
                    applyNumericalStyle(image, "height", params.imageHeight);
                    image.className = swalClasses.image;
                    applyCustomClass(image, params, "image");
                };
                var renderPopup = function renderPopup(instance, params) {
                    var container = getContainer();
                    var popup = getPopup();
                    if (!container || !popup) return;
                    if (params.toast) {
                        applyNumericalStyle(container, "width", params.width);
                        popup.style.width = "100%";
                        var loader = getLoader();
                        loader && popup.insertBefore(loader, getIcon());
                    } else applyNumericalStyle(popup, "width", params.width);
                    applyNumericalStyle(popup, "padding", params.padding);
                    if (params.color) popup.style.color = params.color;
                    if (params.background) popup.style.background = params.background;
                    hide(getValidationMessage());
                    addClasses$1(popup, params);
                };
                var addClasses$1 = function addClasses(popup, params) {
                    var showClass = params.showClass || {};
                    popup.className = "".concat(swalClasses.popup, " ").concat(isVisible$1(popup) ? showClass.popup : "");
                    if (params.toast) {
                        addClass([ document.documentElement, document.body ], swalClasses["toast-shown"]);
                        addClass(popup, swalClasses.toast);
                    } else addClass(popup, swalClasses.modal);
                    applyCustomClass(popup, params, "popup");
                    if (typeof params.customClass === "string") addClass(popup, params.customClass);
                    if (params.icon) addClass(popup, swalClasses["icon-".concat(params.icon)]);
                };
                var renderProgressSteps = function renderProgressSteps(instance, params) {
                    var progressStepsContainer = getProgressSteps();
                    if (!progressStepsContainer) return;
                    var progressSteps = params.progressSteps, currentProgressStep = params.currentProgressStep;
                    if (!progressSteps || progressSteps.length === 0 || currentProgressStep === void 0) {
                        hide(progressStepsContainer);
                        return;
                    }
                    show(progressStepsContainer);
                    progressStepsContainer.textContent = "";
                    if (currentProgressStep >= progressSteps.length) warn("Invalid currentProgressStep parameter, it should be less than progressSteps.length " + "(currentProgressStep like JS arrays starts from 0)");
                    progressSteps.forEach((function(step, index) {
                        var stepEl = createStepElement(step);
                        progressStepsContainer.appendChild(stepEl);
                        if (index === currentProgressStep) addClass(stepEl, swalClasses["active-progress-step"]);
                        if (index !== progressSteps.length - 1) {
                            var lineEl = createLineElement(params);
                            progressStepsContainer.appendChild(lineEl);
                        }
                    }));
                };
                var createStepElement = function createStepElement(step) {
                    var stepEl = document.createElement("li");
                    addClass(stepEl, swalClasses["progress-step"]);
                    setInnerHtml(stepEl, step);
                    return stepEl;
                };
                var createLineElement = function createLineElement(params) {
                    var lineEl = document.createElement("li");
                    addClass(lineEl, swalClasses["progress-step-line"]);
                    if (params.progressStepsDistance) applyNumericalStyle(lineEl, "width", params.progressStepsDistance);
                    return lineEl;
                };
                var renderTitle = function renderTitle(instance, params) {
                    var title = getTitle();
                    if (!title) return;
                    showWhenInnerHtmlPresent(title);
                    toggle(title, params.title || params.titleText, "block");
                    if (params.title) parseHtmlToContainer(params.title, title);
                    if (params.titleText) title.innerText = params.titleText;
                    applyCustomClass(title, params, "title");
                };
                var render = function render(instance, params) {
                    renderPopup(instance, params);
                    renderContainer(instance, params);
                    renderProgressSteps(instance, params);
                    renderIcon(instance, params);
                    renderImage(instance, params);
                    renderTitle(instance, params);
                    renderCloseButton(instance, params);
                    renderContent(instance, params);
                    renderActions(instance, params);
                    renderFooter(instance, params);
                    var popup = getPopup();
                    if (typeof params.didRender === "function" && popup) params.didRender(popup);
                };
                var isVisible = function isVisible() {
                    return isVisible$1(getPopup());
                };
                var clickConfirm = function clickConfirm() {
                    var _dom$getConfirmButton;
                    return (_dom$getConfirmButton = getConfirmButton()) === null || _dom$getConfirmButton === void 0 ? void 0 : _dom$getConfirmButton.click();
                };
                var clickDeny = function clickDeny() {
                    var _dom$getDenyButton;
                    return (_dom$getDenyButton = getDenyButton()) === null || _dom$getDenyButton === void 0 ? void 0 : _dom$getDenyButton.click();
                };
                var clickCancel = function clickCancel() {
                    var _dom$getCancelButton;
                    return (_dom$getCancelButton = getCancelButton()) === null || _dom$getCancelButton === void 0 ? void 0 : _dom$getCancelButton.click();
                };
                var DismissReason = Object.freeze({
                    cancel: "cancel",
                    backdrop: "backdrop",
                    close: "close",
                    esc: "esc",
                    timer: "timer"
                });
                var removeKeydownHandler = function removeKeydownHandler(globalState) {
                    if (globalState.keydownTarget && globalState.keydownHandlerAdded) {
                        globalState.keydownTarget.removeEventListener("keydown", globalState.keydownHandler, {
                            capture: globalState.keydownListenerCapture
                        });
                        globalState.keydownHandlerAdded = false;
                    }
                };
                var addKeydownHandler = function addKeydownHandler(globalState, innerParams, dismissWith) {
                    removeKeydownHandler(globalState);
                    if (!innerParams.toast) {
                        globalState.keydownHandler = function(e) {
                            return keydownHandler(innerParams, e, dismissWith);
                        };
                        globalState.keydownTarget = innerParams.keydownListenerCapture ? window : getPopup();
                        globalState.keydownListenerCapture = innerParams.keydownListenerCapture;
                        globalState.keydownTarget.addEventListener("keydown", globalState.keydownHandler, {
                            capture: globalState.keydownListenerCapture
                        });
                        globalState.keydownHandlerAdded = true;
                    }
                };
                var setFocus = function setFocus(index, increment) {
                    var _dom$getPopup;
                    var focusableElements = getFocusableElements();
                    if (focusableElements.length) {
                        index += increment;
                        if (index === focusableElements.length) index = 0; else if (index === -1) index = focusableElements.length - 1;
                        focusableElements[index].focus();
                        return;
                    }
                    (_dom$getPopup = getPopup()) === null || _dom$getPopup === void 0 || _dom$getPopup.focus();
                };
                var arrowKeysNextButton = [ "ArrowRight", "ArrowDown" ];
                var arrowKeysPreviousButton = [ "ArrowLeft", "ArrowUp" ];
                var keydownHandler = function keydownHandler(innerParams, event, dismissWith) {
                    if (!innerParams) return;
                    if (event.isComposing || event.keyCode === 229) return;
                    if (innerParams.stopKeydownPropagation) event.stopPropagation();
                    if (event.key === "Enter") handleEnter(event, innerParams); else if (event.key === "Tab") handleTab(event); else if ([].concat(arrowKeysNextButton, arrowKeysPreviousButton).includes(event.key)) handleArrows(event.key); else if (event.key === "Escape") handleEsc(event, innerParams, dismissWith);
                };
                var handleEnter = function handleEnter(event, innerParams) {
                    if (!callIfFunction(innerParams.allowEnterKey)) return;
                    var input = getInput$1(getPopup(), innerParams.input);
                    if (event.target && input && event.target instanceof HTMLElement && event.target.outerHTML === input.outerHTML) {
                        if ([ "textarea", "file" ].includes(innerParams.input)) return;
                        clickConfirm();
                        event.preventDefault();
                    }
                };
                var handleTab = function handleTab(event) {
                    var targetElement = event.target;
                    var focusableElements = getFocusableElements();
                    var btnIndex = -1;
                    for (var i = 0; i < focusableElements.length; i++) if (targetElement === focusableElements[i]) {
                        btnIndex = i;
                        break;
                    }
                    if (!event.shiftKey) setFocus(btnIndex, 1); else setFocus(btnIndex, -1);
                    event.stopPropagation();
                    event.preventDefault();
                };
                var handleArrows = function handleArrows(key) {
                    var actions = getActions();
                    var confirmButton = getConfirmButton();
                    var denyButton = getDenyButton();
                    var cancelButton = getCancelButton();
                    if (!actions || !confirmButton || !denyButton || !cancelButton) return;
                    var buttons = [ confirmButton, denyButton, cancelButton ];
                    if (document.activeElement instanceof HTMLElement && !buttons.includes(document.activeElement)) return;
                    var sibling = arrowKeysNextButton.includes(key) ? "nextElementSibling" : "previousElementSibling";
                    var buttonToFocus = document.activeElement;
                    if (!buttonToFocus) return;
                    for (var i = 0; i < actions.children.length; i++) {
                        buttonToFocus = buttonToFocus[sibling];
                        if (!buttonToFocus) return;
                        if (buttonToFocus instanceof HTMLButtonElement && isVisible$1(buttonToFocus)) break;
                    }
                    if (buttonToFocus instanceof HTMLButtonElement) buttonToFocus.focus();
                };
                var handleEsc = function handleEsc(event, innerParams, dismissWith) {
                    if (callIfFunction(innerParams.allowEscapeKey)) {
                        event.preventDefault();
                        dismissWith(DismissReason.esc);
                    }
                };
                var privateMethods = {
                    swalPromiseResolve: new WeakMap,
                    swalPromiseReject: new WeakMap
                };
                var setAriaHidden = function setAriaHidden() {
                    var bodyChildren = Array.from(document.body.children);
                    bodyChildren.forEach((function(el) {
                        if (el === getContainer() || el.contains(getContainer())) return;
                        if (el.hasAttribute("aria-hidden")) el.setAttribute("data-previous-aria-hidden", el.getAttribute("aria-hidden") || "");
                        el.setAttribute("aria-hidden", "true");
                    }));
                };
                var unsetAriaHidden = function unsetAriaHidden() {
                    var bodyChildren = Array.from(document.body.children);
                    bodyChildren.forEach((function(el) {
                        if (el.hasAttribute("data-previous-aria-hidden")) {
                            el.setAttribute("aria-hidden", el.getAttribute("data-previous-aria-hidden") || "");
                            el.removeAttribute("data-previous-aria-hidden");
                        } else el.removeAttribute("aria-hidden");
                    }));
                };
                var isSafariOrIOS = typeof window !== "undefined" && !!window.GestureEvent;
                var iOSfix = function iOSfix() {
                    if (isSafariOrIOS && !hasClass(document.body, swalClasses.iosfix)) {
                        var offset = document.body.scrollTop;
                        document.body.style.top = "".concat(offset * -1, "px");
                        addClass(document.body, swalClasses.iosfix);
                        lockBodyScroll();
                    }
                };
                var lockBodyScroll = function lockBodyScroll() {
                    var container = getContainer();
                    if (!container) return;
                    var preventTouchMove;
                    container.ontouchstart = function(event) {
                        preventTouchMove = shouldPreventTouchMove(event);
                    };
                    container.ontouchmove = function(event) {
                        if (preventTouchMove) {
                            event.preventDefault();
                            event.stopPropagation();
                        }
                    };
                };
                var shouldPreventTouchMove = function shouldPreventTouchMove(event) {
                    var target = event.target;
                    var container = getContainer();
                    var htmlContainer = getHtmlContainer();
                    if (!container || !htmlContainer) return false;
                    if (isStylus(event) || isZoom(event)) return false;
                    if (target === container) return true;
                    if (!isScrollable(container) && target instanceof HTMLElement && target.tagName !== "INPUT" && target.tagName !== "TEXTAREA" && !(isScrollable(htmlContainer) && htmlContainer.contains(target))) return true;
                    return false;
                };
                var isStylus = function isStylus(event) {
                    return event.touches && event.touches.length && event.touches[0].touchType === "stylus";
                };
                var isZoom = function isZoom(event) {
                    return event.touches && event.touches.length > 1;
                };
                var undoIOSfix = function undoIOSfix() {
                    if (hasClass(document.body, swalClasses.iosfix)) {
                        var offset = parseInt(document.body.style.top, 10);
                        removeClass(document.body, swalClasses.iosfix);
                        document.body.style.top = "";
                        document.body.scrollTop = offset * -1;
                    }
                };
                var measureScrollbar = function measureScrollbar() {
                    var scrollDiv = document.createElement("div");
                    scrollDiv.className = swalClasses["scrollbar-measure"];
                    document.body.appendChild(scrollDiv);
                    var scrollbarWidth = scrollDiv.getBoundingClientRect().width - scrollDiv.clientWidth;
                    document.body.removeChild(scrollDiv);
                    return scrollbarWidth;
                };
                var previousBodyPadding = null;
                var replaceScrollbarWithPadding = function replaceScrollbarWithPadding(initialBodyOverflow) {
                    if (previousBodyPadding !== null) return;
                    if (document.body.scrollHeight > window.innerHeight || initialBodyOverflow === "scroll") {
                        previousBodyPadding = parseInt(window.getComputedStyle(document.body).getPropertyValue("padding-right"));
                        document.body.style.paddingRight = "".concat(previousBodyPadding + measureScrollbar(), "px");
                    }
                };
                var undoReplaceScrollbarWithPadding = function undoReplaceScrollbarWithPadding() {
                    if (previousBodyPadding !== null) {
                        document.body.style.paddingRight = "".concat(previousBodyPadding, "px");
                        previousBodyPadding = null;
                    }
                };
                function removePopupAndResetState(instance, container, returnFocus, didClose) {
                    if (isToast()) triggerDidCloseAndDispose(instance, didClose); else {
                        restoreActiveElement(returnFocus).then((function() {
                            return triggerDidCloseAndDispose(instance, didClose);
                        }));
                        removeKeydownHandler(globalState);
                    }
                    if (isSafariOrIOS) {
                        container.setAttribute("style", "display:none !important");
                        container.removeAttribute("class");
                        container.innerHTML = "";
                    } else container.remove();
                    if (isModal()) {
                        undoReplaceScrollbarWithPadding();
                        undoIOSfix();
                        unsetAriaHidden();
                    }
                    removeBodyClasses();
                }
                function removeBodyClasses() {
                    removeClass([ document.documentElement, document.body ], [ swalClasses.shown, swalClasses["height-auto"], swalClasses["no-backdrop"], swalClasses["toast-shown"] ]);
                }
                function close(resolveValue) {
                    resolveValue = prepareResolveValue(resolveValue);
                    var swalPromiseResolve = privateMethods.swalPromiseResolve.get(this);
                    var didClose = triggerClosePopup(this);
                    if (this.isAwaitingPromise) {
                        if (!resolveValue.isDismissed) {
                            handleAwaitingPromise(this);
                            swalPromiseResolve(resolveValue);
                        }
                    } else if (didClose) swalPromiseResolve(resolveValue);
                }
                var triggerClosePopup = function triggerClosePopup(instance) {
                    var popup = getPopup();
                    if (!popup) return false;
                    var innerParams = privateProps.innerParams.get(instance);
                    if (!innerParams || hasClass(popup, innerParams.hideClass.popup)) return false;
                    removeClass(popup, innerParams.showClass.popup);
                    addClass(popup, innerParams.hideClass.popup);
                    var backdrop = getContainer();
                    removeClass(backdrop, innerParams.showClass.backdrop);
                    addClass(backdrop, innerParams.hideClass.backdrop);
                    handlePopupAnimation(instance, popup, innerParams);
                    return true;
                };
                function rejectPromise(error) {
                    var rejectPromise = privateMethods.swalPromiseReject.get(this);
                    handleAwaitingPromise(this);
                    if (rejectPromise) rejectPromise(error);
                }
                var handleAwaitingPromise = function handleAwaitingPromise(instance) {
                    if (instance.isAwaitingPromise) {
                        delete instance.isAwaitingPromise;
                        if (!privateProps.innerParams.get(instance)) instance._destroy();
                    }
                };
                var prepareResolveValue = function prepareResolveValue(resolveValue) {
                    if (typeof resolveValue === "undefined") return {
                        isConfirmed: false,
                        isDenied: false,
                        isDismissed: true
                    };
                    return Object.assign({
                        isConfirmed: false,
                        isDenied: false,
                        isDismissed: false
                    }, resolveValue);
                };
                var handlePopupAnimation = function handlePopupAnimation(instance, popup, innerParams) {
                    var container = getContainer();
                    var animationIsSupported = animationEndEvent && hasCssAnimation(popup);
                    if (typeof innerParams.willClose === "function") innerParams.willClose(popup);
                    if (animationIsSupported) animatePopup(instance, popup, container, innerParams.returnFocus, innerParams.didClose); else removePopupAndResetState(instance, container, innerParams.returnFocus, innerParams.didClose);
                };
                var animatePopup = function animatePopup(instance, popup, container, returnFocus, didClose) {
                    if (!animationEndEvent) return;
                    globalState.swalCloseEventFinishedCallback = removePopupAndResetState.bind(null, instance, container, returnFocus, didClose);
                    popup.addEventListener(animationEndEvent, (function(e) {
                        if (e.target === popup) {
                            globalState.swalCloseEventFinishedCallback();
                            delete globalState.swalCloseEventFinishedCallback;
                        }
                    }));
                };
                var triggerDidCloseAndDispose = function triggerDidCloseAndDispose(instance, didClose) {
                    setTimeout((function() {
                        if (typeof didClose === "function") didClose.bind(instance.params)();
                        if (instance._destroy) instance._destroy();
                    }));
                };
                var showLoading = function showLoading(buttonToReplace) {
                    var popup = getPopup();
                    if (!popup) new Swal;
                    popup = getPopup();
                    if (!popup) return;
                    var loader = getLoader();
                    if (isToast()) hide(getIcon()); else replaceButton(popup, buttonToReplace);
                    show(loader);
                    popup.setAttribute("data-loading", "true");
                    popup.setAttribute("aria-busy", "true");
                    popup.focus();
                };
                var replaceButton = function replaceButton(popup, buttonToReplace) {
                    var actions = getActions();
                    var loader = getLoader();
                    if (!actions || !loader) return;
                    if (!buttonToReplace && isVisible$1(getConfirmButton())) buttonToReplace = getConfirmButton();
                    show(actions);
                    if (buttonToReplace) {
                        hide(buttonToReplace);
                        loader.setAttribute("data-button-to-replace", buttonToReplace.className);
                        actions.insertBefore(loader, buttonToReplace);
                    }
                    addClass([ popup, actions ], swalClasses.loading);
                };
                var handleInputOptionsAndValue = function handleInputOptionsAndValue(instance, params) {
                    if (params.input === "select" || params.input === "radio") handleInputOptions(instance, params); else if ([ "text", "email", "number", "tel", "textarea" ].some((function(i) {
                        return i === params.input;
                    })) && (hasToPromiseFn(params.inputValue) || isPromise(params.inputValue))) {
                        showLoading(getConfirmButton());
                        handleInputValue(instance, params);
                    }
                };
                var getInputValue = function getInputValue(instance, innerParams) {
                    var input = instance.getInput();
                    if (!input) return null;
                    switch (innerParams.input) {
                      case "checkbox":
                        return getCheckboxValue(input);

                      case "radio":
                        return getRadioValue(input);

                      case "file":
                        return getFileValue(input);

                      default:
                        return innerParams.inputAutoTrim ? input.value.trim() : input.value;
                    }
                };
                var getCheckboxValue = function getCheckboxValue(input) {
                    return input.checked ? 1 : 0;
                };
                var getRadioValue = function getRadioValue(input) {
                    return input.checked ? input.value : null;
                };
                var getFileValue = function getFileValue(input) {
                    return input.files && input.files.length ? input.getAttribute("multiple") !== null ? input.files : input.files[0] : null;
                };
                var handleInputOptions = function handleInputOptions(instance, params) {
                    var popup = getPopup();
                    if (!popup) return;
                    var processInputOptions = function processInputOptions(inputOptions) {
                        if (params.input === "select") populateSelectOptions(popup, formatInputOptions(inputOptions), params); else if (params.input === "radio") populateRadioOptions(popup, formatInputOptions(inputOptions), params);
                    };
                    if (hasToPromiseFn(params.inputOptions) || isPromise(params.inputOptions)) {
                        showLoading(getConfirmButton());
                        asPromise(params.inputOptions).then((function(inputOptions) {
                            instance.hideLoading();
                            processInputOptions(inputOptions);
                        }));
                    } else if (_typeof(params.inputOptions) === "object") processInputOptions(params.inputOptions); else error("Unexpected type of inputOptions! Expected object, Map or Promise, got ".concat(_typeof(params.inputOptions)));
                };
                var handleInputValue = function handleInputValue(instance, params) {
                    var input = instance.getInput();
                    if (!input) return;
                    hide(input);
                    asPromise(params.inputValue).then((function(inputValue) {
                        input.value = params.input === "number" ? "".concat(parseFloat(inputValue) || 0) : "".concat(inputValue);
                        show(input);
                        input.focus();
                        instance.hideLoading();
                    }))["catch"]((function(err) {
                        error("Error in inputValue promise: ".concat(err));
                        input.value = "";
                        show(input);
                        input.focus();
                        instance.hideLoading();
                    }));
                };
                function populateSelectOptions(popup, inputOptions, params) {
                    var select = getDirectChildByClass(popup, swalClasses.select);
                    if (!select) return;
                    var renderOption = function renderOption(parent, optionLabel, optionValue) {
                        var option = document.createElement("option");
                        option.value = optionValue;
                        setInnerHtml(option, optionLabel);
                        option.selected = isSelected(optionValue, params.inputValue);
                        parent.appendChild(option);
                    };
                    inputOptions.forEach((function(inputOption) {
                        var optionValue = inputOption[0];
                        var optionLabel = inputOption[1];
                        if (Array.isArray(optionLabel)) {
                            var optgroup = document.createElement("optgroup");
                            optgroup.label = optionValue;
                            optgroup.disabled = false;
                            select.appendChild(optgroup);
                            optionLabel.forEach((function(o) {
                                return renderOption(optgroup, o[1], o[0]);
                            }));
                        } else renderOption(select, optionLabel, optionValue);
                    }));
                    select.focus();
                }
                function populateRadioOptions(popup, inputOptions, params) {
                    var radio = getDirectChildByClass(popup, swalClasses.radio);
                    if (!radio) return;
                    inputOptions.forEach((function(inputOption) {
                        var radioValue = inputOption[0];
                        var radioLabel = inputOption[1];
                        var radioInput = document.createElement("input");
                        var radioLabelElement = document.createElement("label");
                        radioInput.type = "radio";
                        radioInput.name = swalClasses.radio;
                        radioInput.value = radioValue;
                        if (isSelected(radioValue, params.inputValue)) radioInput.checked = true;
                        var label = document.createElement("span");
                        setInnerHtml(label, radioLabel);
                        label.className = swalClasses.label;
                        radioLabelElement.appendChild(radioInput);
                        radioLabelElement.appendChild(label);
                        radio.appendChild(radioLabelElement);
                    }));
                    var radios = radio.querySelectorAll("input");
                    if (radios.length) radios[0].focus();
                }
                var formatInputOptions = function formatInputOptions(inputOptions) {
                    var result = [];
                    if (inputOptions instanceof Map) inputOptions.forEach((function(value, key) {
                        var valueFormatted = value;
                        if (_typeof(valueFormatted) === "object") valueFormatted = formatInputOptions(valueFormatted);
                        result.push([ key, valueFormatted ]);
                    })); else Object.keys(inputOptions).forEach((function(key) {
                        var valueFormatted = inputOptions[key];
                        if (_typeof(valueFormatted) === "object") valueFormatted = formatInputOptions(valueFormatted);
                        result.push([ key, valueFormatted ]);
                    }));
                    return result;
                };
                var isSelected = function isSelected(optionValue, inputValue) {
                    return !!inputValue && inputValue.toString() === optionValue.toString();
                };
                var _this = void 0;
                var handleConfirmButtonClick = function handleConfirmButtonClick(instance) {
                    var innerParams = privateProps.innerParams.get(instance);
                    instance.disableButtons();
                    if (innerParams.input) handleConfirmOrDenyWithInput(instance, "confirm"); else confirm(instance, true);
                };
                var handleDenyButtonClick = function handleDenyButtonClick(instance) {
                    var innerParams = privateProps.innerParams.get(instance);
                    instance.disableButtons();
                    if (innerParams.returnInputValueOnDeny) handleConfirmOrDenyWithInput(instance, "deny"); else deny(instance, false);
                };
                var handleCancelButtonClick = function handleCancelButtonClick(instance, dismissWith) {
                    instance.disableButtons();
                    dismissWith(DismissReason.cancel);
                };
                var handleConfirmOrDenyWithInput = function handleConfirmOrDenyWithInput(instance, type) {
                    var innerParams = privateProps.innerParams.get(instance);
                    if (!innerParams.input) {
                        error('The "input" parameter is needed to be set when using returnInputValueOn'.concat(capitalizeFirstLetter(type)));
                        return;
                    }
                    var input = instance.getInput();
                    var inputValue = getInputValue(instance, innerParams);
                    if (innerParams.inputValidator) handleInputValidator(instance, inputValue, type); else if (input && !input.checkValidity()) {
                        instance.enableButtons();
                        instance.showValidationMessage(innerParams.validationMessage);
                    } else if (type === "deny") deny(instance, inputValue); else confirm(instance, inputValue);
                };
                var handleInputValidator = function handleInputValidator(instance, inputValue, type) {
                    var innerParams = privateProps.innerParams.get(instance);
                    instance.disableInput();
                    var validationPromise = Promise.resolve().then((function() {
                        return asPromise(innerParams.inputValidator(inputValue, innerParams.validationMessage));
                    }));
                    validationPromise.then((function(validationMessage) {
                        instance.enableButtons();
                        instance.enableInput();
                        if (validationMessage) instance.showValidationMessage(validationMessage); else if (type === "deny") deny(instance, inputValue); else confirm(instance, inputValue);
                    }));
                };
                var deny = function deny(instance, value) {
                    var innerParams = privateProps.innerParams.get(instance || _this);
                    if (innerParams.showLoaderOnDeny) showLoading(getDenyButton());
                    if (innerParams.preDeny) {
                        instance.isAwaitingPromise = true;
                        var preDenyPromise = Promise.resolve().then((function() {
                            return asPromise(innerParams.preDeny(value, innerParams.validationMessage));
                        }));
                        preDenyPromise.then((function(preDenyValue) {
                            if (preDenyValue === false) {
                                instance.hideLoading();
                                handleAwaitingPromise(instance);
                            } else instance.close({
                                isDenied: true,
                                value: typeof preDenyValue === "undefined" ? value : preDenyValue
                            });
                        }))["catch"]((function(error) {
                            return rejectWith(instance || _this, error);
                        }));
                    } else instance.close({
                        isDenied: true,
                        value
                    });
                };
                var succeedWith = function succeedWith(instance, value) {
                    instance.close({
                        isConfirmed: true,
                        value
                    });
                };
                var rejectWith = function rejectWith(instance, error) {
                    instance.rejectPromise(error);
                };
                var confirm = function confirm(instance, value) {
                    var innerParams = privateProps.innerParams.get(instance || _this);
                    if (innerParams.showLoaderOnConfirm) showLoading();
                    if (innerParams.preConfirm) {
                        instance.resetValidationMessage();
                        instance.isAwaitingPromise = true;
                        var preConfirmPromise = Promise.resolve().then((function() {
                            return asPromise(innerParams.preConfirm(value, innerParams.validationMessage));
                        }));
                        preConfirmPromise.then((function(preConfirmValue) {
                            if (isVisible$1(getValidationMessage()) || preConfirmValue === false) {
                                instance.hideLoading();
                                handleAwaitingPromise(instance);
                            } else succeedWith(instance, typeof preConfirmValue === "undefined" ? value : preConfirmValue);
                        }))["catch"]((function(error) {
                            return rejectWith(instance || _this, error);
                        }));
                    } else succeedWith(instance, value);
                };
                function hideLoading() {
                    var innerParams = privateProps.innerParams.get(this);
                    if (!innerParams) return;
                    var domCache = privateProps.domCache.get(this);
                    hide(domCache.loader);
                    if (isToast()) {
                        if (innerParams.icon) show(getIcon());
                    } else showRelatedButton(domCache);
                    removeClass([ domCache.popup, domCache.actions ], swalClasses.loading);
                    domCache.popup.removeAttribute("aria-busy");
                    domCache.popup.removeAttribute("data-loading");
                    domCache.confirmButton.disabled = false;
                    domCache.denyButton.disabled = false;
                    domCache.cancelButton.disabled = false;
                }
                var showRelatedButton = function showRelatedButton(domCache) {
                    var buttonToReplace = domCache.popup.getElementsByClassName(domCache.loader.getAttribute("data-button-to-replace"));
                    if (buttonToReplace.length) show(buttonToReplace[0], "inline-block"); else if (allButtonsAreHidden()) hide(domCache.actions);
                };
                function getInput() {
                    var innerParams = privateProps.innerParams.get(this);
                    var domCache = privateProps.domCache.get(this);
                    if (!domCache) return null;
                    return getInput$1(domCache.popup, innerParams.input);
                }
                function setButtonsDisabled(instance, buttons, disabled) {
                    var domCache = privateProps.domCache.get(instance);
                    buttons.forEach((function(button) {
                        domCache[button].disabled = disabled;
                    }));
                }
                function setInputDisabled(input, disabled) {
                    var popup = getPopup();
                    if (!popup || !input) return;
                    if (input.type === "radio") {
                        var radios = popup.querySelectorAll('[name="'.concat(swalClasses.radio, '"]'));
                        for (var i = 0; i < radios.length; i++) radios[i].disabled = disabled;
                    } else input.disabled = disabled;
                }
                function enableButtons() {
                    setButtonsDisabled(this, [ "confirmButton", "denyButton", "cancelButton" ], false);
                }
                function disableButtons() {
                    setButtonsDisabled(this, [ "confirmButton", "denyButton", "cancelButton" ], true);
                }
                function enableInput() {
                    setInputDisabled(this.getInput(), false);
                }
                function disableInput() {
                    setInputDisabled(this.getInput(), true);
                }
                function showValidationMessage(error) {
                    var domCache = privateProps.domCache.get(this);
                    var params = privateProps.innerParams.get(this);
                    setInnerHtml(domCache.validationMessage, error);
                    domCache.validationMessage.className = swalClasses["validation-message"];
                    if (params.customClass && params.customClass.validationMessage) addClass(domCache.validationMessage, params.customClass.validationMessage);
                    show(domCache.validationMessage);
                    var input = this.getInput();
                    if (input) {
                        input.setAttribute("aria-invalid", "true");
                        input.setAttribute("aria-describedby", swalClasses["validation-message"]);
                        focusInput(input);
                        addClass(input, swalClasses.inputerror);
                    }
                }
                function resetValidationMessage() {
                    var domCache = privateProps.domCache.get(this);
                    if (domCache.validationMessage) hide(domCache.validationMessage);
                    var input = this.getInput();
                    if (input) {
                        input.removeAttribute("aria-invalid");
                        input.removeAttribute("aria-describedby");
                        removeClass(input, swalClasses.inputerror);
                    }
                }
                var defaultParams = {
                    title: "",
                    titleText: "",
                    text: "",
                    html: "",
                    footer: "",
                    icon: void 0,
                    iconColor: void 0,
                    iconHtml: void 0,
                    template: void 0,
                    toast: false,
                    animation: true,
                    showClass: {
                        popup: "swal2-show",
                        backdrop: "swal2-backdrop-show",
                        icon: "swal2-icon-show"
                    },
                    hideClass: {
                        popup: "swal2-hide",
                        backdrop: "swal2-backdrop-hide",
                        icon: "swal2-icon-hide"
                    },
                    customClass: {},
                    target: "body",
                    color: void 0,
                    backdrop: true,
                    heightAuto: true,
                    allowOutsideClick: true,
                    allowEscapeKey: true,
                    allowEnterKey: true,
                    stopKeydownPropagation: true,
                    keydownListenerCapture: false,
                    showConfirmButton: true,
                    showDenyButton: false,
                    showCancelButton: false,
                    preConfirm: void 0,
                    preDeny: void 0,
                    confirmButtonText: "OK",
                    confirmButtonAriaLabel: "",
                    confirmButtonColor: void 0,
                    denyButtonText: "No",
                    denyButtonAriaLabel: "",
                    denyButtonColor: void 0,
                    cancelButtonText: "Cancel",
                    cancelButtonAriaLabel: "",
                    cancelButtonColor: void 0,
                    buttonsStyling: true,
                    reverseButtons: false,
                    focusConfirm: true,
                    focusDeny: false,
                    focusCancel: false,
                    returnFocus: true,
                    showCloseButton: false,
                    closeButtonHtml: "&times;",
                    closeButtonAriaLabel: "Close this dialog",
                    loaderHtml: "",
                    showLoaderOnConfirm: false,
                    showLoaderOnDeny: false,
                    imageUrl: void 0,
                    imageWidth: void 0,
                    imageHeight: void 0,
                    imageAlt: "",
                    timer: void 0,
                    timerProgressBar: false,
                    width: void 0,
                    padding: void 0,
                    background: void 0,
                    input: void 0,
                    inputPlaceholder: "",
                    inputLabel: "",
                    inputValue: "",
                    inputOptions: {},
                    inputAutoFocus: true,
                    inputAutoTrim: true,
                    inputAttributes: {},
                    inputValidator: void 0,
                    returnInputValueOnDeny: false,
                    validationMessage: void 0,
                    grow: false,
                    position: "center",
                    progressSteps: [],
                    currentProgressStep: void 0,
                    progressStepsDistance: void 0,
                    willOpen: void 0,
                    didOpen: void 0,
                    didRender: void 0,
                    willClose: void 0,
                    didClose: void 0,
                    didDestroy: void 0,
                    scrollbarPadding: true
                };
                var updatableParams = [ "allowEscapeKey", "allowOutsideClick", "background", "buttonsStyling", "cancelButtonAriaLabel", "cancelButtonColor", "cancelButtonText", "closeButtonAriaLabel", "closeButtonHtml", "color", "confirmButtonAriaLabel", "confirmButtonColor", "confirmButtonText", "currentProgressStep", "customClass", "denyButtonAriaLabel", "denyButtonColor", "denyButtonText", "didClose", "didDestroy", "footer", "hideClass", "html", "icon", "iconColor", "iconHtml", "imageAlt", "imageHeight", "imageUrl", "imageWidth", "preConfirm", "preDeny", "progressSteps", "returnFocus", "reverseButtons", "showCancelButton", "showCloseButton", "showConfirmButton", "showDenyButton", "text", "title", "titleText", "willClose" ];
                var deprecatedParams = {};
                var toastIncompatibleParams = [ "allowOutsideClick", "allowEnterKey", "backdrop", "focusConfirm", "focusDeny", "focusCancel", "returnFocus", "heightAuto", "keydownListenerCapture" ];
                var isValidParameter = function isValidParameter(paramName) {
                    return Object.prototype.hasOwnProperty.call(defaultParams, paramName);
                };
                var isUpdatableParameter = function isUpdatableParameter(paramName) {
                    return updatableParams.indexOf(paramName) !== -1;
                };
                var isDeprecatedParameter = function isDeprecatedParameter(paramName) {
                    return deprecatedParams[paramName];
                };
                var checkIfParamIsValid = function checkIfParamIsValid(param) {
                    if (!isValidParameter(param)) warn('Unknown parameter "'.concat(param, '"'));
                };
                var checkIfToastParamIsValid = function checkIfToastParamIsValid(param) {
                    if (toastIncompatibleParams.includes(param)) warn('The parameter "'.concat(param, '" is incompatible with toasts'));
                };
                var checkIfParamIsDeprecated = function checkIfParamIsDeprecated(param) {
                    var isDeprecated = isDeprecatedParameter(param);
                    if (isDeprecated) warnAboutDeprecation(param, isDeprecated);
                };
                var showWarningsForParams = function showWarningsForParams(params) {
                    if (params.backdrop === false && params.allowOutsideClick) warn('"allowOutsideClick" parameter requires `backdrop` parameter to be set to `true`');
                    for (var param in params) {
                        checkIfParamIsValid(param);
                        if (params.toast) checkIfToastParamIsValid(param);
                        checkIfParamIsDeprecated(param);
                    }
                };
                function update(params) {
                    var popup = getPopup();
                    var innerParams = privateProps.innerParams.get(this);
                    if (!popup || hasClass(popup, innerParams.hideClass.popup)) {
                        warn("You're trying to update the closed or closing popup, that won't work. Use the update() method in preConfirm parameter or show a new popup.");
                        return;
                    }
                    var validUpdatableParams = filterValidParams(params);
                    var updatedParams = Object.assign({}, innerParams, validUpdatableParams);
                    render(this, updatedParams);
                    privateProps.innerParams.set(this, updatedParams);
                    Object.defineProperties(this, {
                        params: {
                            value: Object.assign({}, this.params, params),
                            writable: false,
                            enumerable: true
                        }
                    });
                }
                var filterValidParams = function filterValidParams(params) {
                    var validUpdatableParams = {};
                    Object.keys(params).forEach((function(param) {
                        if (isUpdatableParameter(param)) validUpdatableParams[param] = params[param]; else warn("Invalid parameter to update: ".concat(param));
                    }));
                    return validUpdatableParams;
                };
                function _destroy() {
                    var domCache = privateProps.domCache.get(this);
                    var innerParams = privateProps.innerParams.get(this);
                    if (!innerParams) {
                        disposeWeakMaps(this);
                        return;
                    }
                    if (domCache.popup && globalState.swalCloseEventFinishedCallback) {
                        globalState.swalCloseEventFinishedCallback();
                        delete globalState.swalCloseEventFinishedCallback;
                    }
                    if (typeof innerParams.didDestroy === "function") innerParams.didDestroy();
                    disposeSwal(this);
                }
                var disposeSwal = function disposeSwal(instance) {
                    disposeWeakMaps(instance);
                    delete instance.params;
                    delete globalState.keydownHandler;
                    delete globalState.keydownTarget;
                    delete globalState.currentInstance;
                };
                var disposeWeakMaps = function disposeWeakMaps(instance) {
                    if (instance.isAwaitingPromise) {
                        unsetWeakMaps(privateProps, instance);
                        instance.isAwaitingPromise = true;
                    } else {
                        unsetWeakMaps(privateMethods, instance);
                        unsetWeakMaps(privateProps, instance);
                        delete instance.isAwaitingPromise;
                        delete instance.disableButtons;
                        delete instance.enableButtons;
                        delete instance.getInput;
                        delete instance.disableInput;
                        delete instance.enableInput;
                        delete instance.hideLoading;
                        delete instance.disableLoading;
                        delete instance.showValidationMessage;
                        delete instance.resetValidationMessage;
                        delete instance.close;
                        delete instance.closePopup;
                        delete instance.closeModal;
                        delete instance.closeToast;
                        delete instance.rejectPromise;
                        delete instance.update;
                        delete instance._destroy;
                    }
                };
                var unsetWeakMaps = function unsetWeakMaps(obj, instance) {
                    for (var i in obj) obj[i]["delete"](instance);
                };
                var instanceMethods = Object.freeze({
                    __proto__: null,
                    _destroy,
                    close,
                    closeModal: close,
                    closePopup: close,
                    closeToast: close,
                    disableButtons,
                    disableInput,
                    disableLoading: hideLoading,
                    enableButtons,
                    enableInput,
                    getInput,
                    handleAwaitingPromise,
                    hideLoading,
                    rejectPromise,
                    resetValidationMessage,
                    showValidationMessage,
                    update
                });
                var handlePopupClick = function handlePopupClick(innerParams, domCache, dismissWith) {
                    if (innerParams.toast) handleToastClick(innerParams, domCache, dismissWith); else {
                        handleModalMousedown(domCache);
                        handleContainerMousedown(domCache);
                        handleModalClick(innerParams, domCache, dismissWith);
                    }
                };
                var handleToastClick = function handleToastClick(innerParams, domCache, dismissWith) {
                    domCache.popup.onclick = function() {
                        if (innerParams && (isAnyButtonShown(innerParams) || innerParams.timer || innerParams.input)) return;
                        dismissWith(DismissReason.close);
                    };
                };
                var isAnyButtonShown = function isAnyButtonShown(innerParams) {
                    return !!(innerParams.showConfirmButton || innerParams.showDenyButton || innerParams.showCancelButton || innerParams.showCloseButton);
                };
                var ignoreOutsideClick = false;
                var handleModalMousedown = function handleModalMousedown(domCache) {
                    domCache.popup.onmousedown = function() {
                        domCache.container.onmouseup = function(e) {
                            domCache.container.onmouseup = function() {};
                            if (e.target === domCache.container) ignoreOutsideClick = true;
                        };
                    };
                };
                var handleContainerMousedown = function handleContainerMousedown(domCache) {
                    domCache.container.onmousedown = function() {
                        domCache.popup.onmouseup = function(e) {
                            domCache.popup.onmouseup = function() {};
                            if (e.target === domCache.popup || e.target instanceof HTMLElement && domCache.popup.contains(e.target)) ignoreOutsideClick = true;
                        };
                    };
                };
                var handleModalClick = function handleModalClick(innerParams, domCache, dismissWith) {
                    domCache.container.onclick = function(e) {
                        if (ignoreOutsideClick) {
                            ignoreOutsideClick = false;
                            return;
                        }
                        if (e.target === domCache.container && callIfFunction(innerParams.allowOutsideClick)) dismissWith(DismissReason.backdrop);
                    };
                };
                var isJqueryElement = function isJqueryElement(elem) {
                    return _typeof(elem) === "object" && elem.jquery;
                };
                var isElement = function isElement(elem) {
                    return elem instanceof Element || isJqueryElement(elem);
                };
                var argsToParams = function argsToParams(args) {
                    var params = {};
                    if (_typeof(args[0]) === "object" && !isElement(args[0])) Object.assign(params, args[0]); else [ "title", "html", "icon" ].forEach((function(name, index) {
                        var arg = args[index];
                        if (typeof arg === "string" || isElement(arg)) params[name] = arg; else if (arg !== void 0) error("Unexpected type of ".concat(name, '! Expected "string" or "Element", got ').concat(_typeof(arg)));
                    }));
                    return params;
                };
                function fire() {
                    var Swal = this;
                    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) args[_key] = arguments[_key];
                    return _construct(Swal, args);
                }
                function mixin(mixinParams) {
                    var MixinSwal = function(_this) {
                        _inherits(MixinSwal, _this);
                        var _super = _createSuper(MixinSwal);
                        function MixinSwal() {
                            _classCallCheck(this, MixinSwal);
                            return _super.apply(this, arguments);
                        }
                        _createClass(MixinSwal, [ {
                            key: "_main",
                            value: function _main(params, priorityMixinParams) {
                                return _get(_getPrototypeOf(MixinSwal.prototype), "_main", this).call(this, params, Object.assign({}, mixinParams, priorityMixinParams));
                            }
                        } ]);
                        return MixinSwal;
                    }(this);
                    return MixinSwal;
                }
                var getTimerLeft = function getTimerLeft() {
                    return globalState.timeout && globalState.timeout.getTimerLeft();
                };
                var stopTimer = function stopTimer() {
                    if (globalState.timeout) {
                        stopTimerProgressBar();
                        return globalState.timeout.stop();
                    }
                };
                var resumeTimer = function resumeTimer() {
                    if (globalState.timeout) {
                        var remaining = globalState.timeout.start();
                        animateTimerProgressBar(remaining);
                        return remaining;
                    }
                };
                var toggleTimer = function toggleTimer() {
                    var timer = globalState.timeout;
                    return timer && (timer.running ? stopTimer() : resumeTimer());
                };
                var increaseTimer = function increaseTimer(ms) {
                    if (globalState.timeout) {
                        var remaining = globalState.timeout.increase(ms);
                        animateTimerProgressBar(remaining, true);
                        return remaining;
                    }
                };
                var isTimerRunning = function isTimerRunning() {
                    return !!(globalState.timeout && globalState.timeout.isRunning());
                };
                var bodyClickListenerAdded = false;
                var clickHandlers = {};
                function bindClickHandler() {
                    var attr = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "data-swal-template";
                    clickHandlers[attr] = this;
                    if (!bodyClickListenerAdded) {
                        document.body.addEventListener("click", bodyClickListener);
                        bodyClickListenerAdded = true;
                    }
                }
                var bodyClickListener = function bodyClickListener(event) {
                    for (var el = event.target; el && el !== document; el = el.parentNode) for (var attr in clickHandlers) {
                        var template = el.getAttribute(attr);
                        if (template) {
                            clickHandlers[attr].fire({
                                template
                            });
                            return;
                        }
                    }
                };
                var staticMethods = Object.freeze({
                    __proto__: null,
                    argsToParams,
                    bindClickHandler,
                    clickCancel,
                    clickConfirm,
                    clickDeny,
                    enableLoading: showLoading,
                    fire,
                    getActions,
                    getCancelButton,
                    getCloseButton,
                    getConfirmButton,
                    getContainer,
                    getDenyButton,
                    getFocusableElements,
                    getFooter,
                    getHtmlContainer,
                    getIcon,
                    getIconContent,
                    getImage,
                    getInputLabel,
                    getLoader,
                    getPopup,
                    getProgressSteps,
                    getTimerLeft,
                    getTimerProgressBar,
                    getTitle,
                    getValidationMessage,
                    increaseTimer,
                    isDeprecatedParameter,
                    isLoading,
                    isTimerRunning,
                    isUpdatableParameter,
                    isValidParameter,
                    isVisible,
                    mixin,
                    resumeTimer,
                    showLoading,
                    stopTimer,
                    toggleTimer
                });
                var Timer = function() {
                    function Timer(callback, delay) {
                        _classCallCheck(this, Timer);
                        this.callback = callback;
                        this.remaining = delay;
                        this.running = false;
                        this.start();
                    }
                    _createClass(Timer, [ {
                        key: "start",
                        value: function start() {
                            if (!this.running) {
                                this.running = true;
                                this.started = new Date;
                                this.id = setTimeout(this.callback, this.remaining);
                            }
                            return this.remaining;
                        }
                    }, {
                        key: "stop",
                        value: function stop() {
                            if (this.started && this.running) {
                                this.running = false;
                                clearTimeout(this.id);
                                this.remaining -= (new Date).getTime() - this.started.getTime();
                            }
                            return this.remaining;
                        }
                    }, {
                        key: "increase",
                        value: function increase(n) {
                            var running = this.running;
                            if (running) this.stop();
                            this.remaining += n;
                            if (running) this.start();
                            return this.remaining;
                        }
                    }, {
                        key: "getTimerLeft",
                        value: function getTimerLeft() {
                            if (this.running) {
                                this.stop();
                                this.start();
                            }
                            return this.remaining;
                        }
                    }, {
                        key: "isRunning",
                        value: function isRunning() {
                            return this.running;
                        }
                    } ]);
                    return Timer;
                }();
                var swalStringParams = [ "swal-title", "swal-html", "swal-footer" ];
                var getTemplateParams = function getTemplateParams(params) {
                    var template = typeof params.template === "string" ? document.querySelector(params.template) : params.template;
                    if (!template) return {};
                    var templateContent = template.content;
                    showWarningsForElements(templateContent);
                    var result = Object.assign(getSwalParams(templateContent), getSwalFunctionParams(templateContent), getSwalButtons(templateContent), getSwalImage(templateContent), getSwalIcon(templateContent), getSwalInput(templateContent), getSwalStringParams(templateContent, swalStringParams));
                    return result;
                };
                var getSwalParams = function getSwalParams(templateContent) {
                    var result = {};
                    var swalParams = Array.from(templateContent.querySelectorAll("swal-param"));
                    swalParams.forEach((function(param) {
                        showWarningsForAttributes(param, [ "name", "value" ]);
                        var paramName = param.getAttribute("name");
                        var value = param.getAttribute("value");
                        if (typeof defaultParams[paramName] === "boolean") result[paramName] = value !== "false"; else if (_typeof(defaultParams[paramName]) === "object") result[paramName] = JSON.parse(value); else result[paramName] = value;
                    }));
                    return result;
                };
                var getSwalFunctionParams = function getSwalFunctionParams(templateContent) {
                    var result = {};
                    var swalFunctions = Array.from(templateContent.querySelectorAll("swal-function-param"));
                    swalFunctions.forEach((function(param) {
                        var paramName = param.getAttribute("name");
                        var value = param.getAttribute("value");
                        result[paramName] = new Function("return ".concat(value))();
                    }));
                    return result;
                };
                var getSwalButtons = function getSwalButtons(templateContent) {
                    var result = {};
                    var swalButtons = Array.from(templateContent.querySelectorAll("swal-button"));
                    swalButtons.forEach((function(button) {
                        showWarningsForAttributes(button, [ "type", "color", "aria-label" ]);
                        var type = button.getAttribute("type");
                        result["".concat(type, "ButtonText")] = button.innerHTML;
                        result["show".concat(capitalizeFirstLetter(type), "Button")] = true;
                        if (button.hasAttribute("color")) result["".concat(type, "ButtonColor")] = button.getAttribute("color");
                        if (button.hasAttribute("aria-label")) result["".concat(type, "ButtonAriaLabel")] = button.getAttribute("aria-label");
                    }));
                    return result;
                };
                var getSwalImage = function getSwalImage(templateContent) {
                    var result = {};
                    var image = templateContent.querySelector("swal-image");
                    if (image) {
                        showWarningsForAttributes(image, [ "src", "width", "height", "alt" ]);
                        if (image.hasAttribute("src")) result.imageUrl = image.getAttribute("src");
                        if (image.hasAttribute("width")) result.imageWidth = image.getAttribute("width");
                        if (image.hasAttribute("height")) result.imageHeight = image.getAttribute("height");
                        if (image.hasAttribute("alt")) result.imageAlt = image.getAttribute("alt");
                    }
                    return result;
                };
                var getSwalIcon = function getSwalIcon(templateContent) {
                    var result = {};
                    var icon = templateContent.querySelector("swal-icon");
                    if (icon) {
                        showWarningsForAttributes(icon, [ "type", "color" ]);
                        if (icon.hasAttribute("type")) result.icon = icon.getAttribute("type");
                        if (icon.hasAttribute("color")) result.iconColor = icon.getAttribute("color");
                        result.iconHtml = icon.innerHTML;
                    }
                    return result;
                };
                var getSwalInput = function getSwalInput(templateContent) {
                    var result = {};
                    var input = templateContent.querySelector("swal-input");
                    if (input) {
                        showWarningsForAttributes(input, [ "type", "label", "placeholder", "value" ]);
                        result.input = input.getAttribute("type") || "text";
                        if (input.hasAttribute("label")) result.inputLabel = input.getAttribute("label");
                        if (input.hasAttribute("placeholder")) result.inputPlaceholder = input.getAttribute("placeholder");
                        if (input.hasAttribute("value")) result.inputValue = input.getAttribute("value");
                    }
                    var inputOptions = Array.from(templateContent.querySelectorAll("swal-input-option"));
                    if (inputOptions.length) {
                        result.inputOptions = {};
                        inputOptions.forEach((function(option) {
                            showWarningsForAttributes(option, [ "value" ]);
                            var optionValue = option.getAttribute("value");
                            var optionName = option.innerHTML;
                            result.inputOptions[optionValue] = optionName;
                        }));
                    }
                    return result;
                };
                var getSwalStringParams = function getSwalStringParams(templateContent, paramNames) {
                    var result = {};
                    for (var i in paramNames) {
                        var paramName = paramNames[i];
                        var tag = templateContent.querySelector(paramName);
                        if (tag) {
                            showWarningsForAttributes(tag, []);
                            result[paramName.replace(/^swal-/, "")] = tag.innerHTML.trim();
                        }
                    }
                    return result;
                };
                var showWarningsForElements = function showWarningsForElements(templateContent) {
                    var allowedElements = swalStringParams.concat([ "swal-param", "swal-function-param", "swal-button", "swal-image", "swal-icon", "swal-input", "swal-input-option" ]);
                    Array.from(templateContent.children).forEach((function(el) {
                        var tagName = el.tagName.toLowerCase();
                        if (!allowedElements.includes(tagName)) warn("Unrecognized element <".concat(tagName, ">"));
                    }));
                };
                var showWarningsForAttributes = function showWarningsForAttributes(el, allowedAttributes) {
                    Array.from(el.attributes).forEach((function(attribute) {
                        if (allowedAttributes.indexOf(attribute.name) === -1) warn([ 'Unrecognized attribute "'.concat(attribute.name, '" on <').concat(el.tagName.toLowerCase(), ">."), "".concat(allowedAttributes.length ? "Allowed attributes are: ".concat(allowedAttributes.join(", ")) : "To set the value, use HTML within the element.") ]);
                    }));
                };
                var SHOW_CLASS_TIMEOUT = 10;
                var openPopup = function openPopup(params) {
                    var container = getContainer();
                    var popup = getPopup();
                    if (typeof params.willOpen === "function") params.willOpen(popup);
                    var bodyStyles = window.getComputedStyle(document.body);
                    var initialBodyOverflow = bodyStyles.overflowY;
                    addClasses(container, popup, params);
                    setTimeout((function() {
                        setScrollingVisibility(container, popup);
                    }), SHOW_CLASS_TIMEOUT);
                    if (isModal()) {
                        fixScrollContainer(container, params.scrollbarPadding, initialBodyOverflow);
                        setAriaHidden();
                    }
                    if (!isToast() && !globalState.previousActiveElement) globalState.previousActiveElement = document.activeElement;
                    if (typeof params.didOpen === "function") setTimeout((function() {
                        return params.didOpen(popup);
                    }));
                    removeClass(container, swalClasses["no-transition"]);
                };
                var swalOpenAnimationFinished = function swalOpenAnimationFinished(event) {
                    var popup = getPopup();
                    if (event.target !== popup || !animationEndEvent) return;
                    var container = getContainer();
                    popup.removeEventListener(animationEndEvent, swalOpenAnimationFinished);
                    container.style.overflowY = "auto";
                };
                var setScrollingVisibility = function setScrollingVisibility(container, popup) {
                    if (animationEndEvent && hasCssAnimation(popup)) {
                        container.style.overflowY = "hidden";
                        popup.addEventListener(animationEndEvent, swalOpenAnimationFinished);
                    } else container.style.overflowY = "auto";
                };
                var fixScrollContainer = function fixScrollContainer(container, scrollbarPadding, initialBodyOverflow) {
                    iOSfix();
                    if (scrollbarPadding && initialBodyOverflow !== "hidden") replaceScrollbarWithPadding(initialBodyOverflow);
                    setTimeout((function() {
                        container.scrollTop = 0;
                    }));
                };
                var addClasses = function addClasses(container, popup, params) {
                    addClass(container, params.showClass.backdrop);
                    if (params.animation) {
                        popup.style.setProperty("opacity", "0", "important");
                        show(popup, "grid");
                        setTimeout((function() {
                            addClass(popup, params.showClass.popup);
                            popup.style.removeProperty("opacity");
                        }), SHOW_CLASS_TIMEOUT);
                    } else show(popup, "grid");
                    addClass([ document.documentElement, document.body ], swalClasses.shown);
                    if (params.heightAuto && params.backdrop && !params.toast) addClass([ document.documentElement, document.body ], swalClasses["height-auto"]);
                };
                var defaultInputValidators = {
                    email: function email(string, validationMessage) {
                        return /^[a-zA-Z0-9.+_-]+@[a-zA-Z0-9.-]+\.[a-zA-Z0-9-]{2,24}$/.test(string) ? Promise.resolve() : Promise.resolve(validationMessage || "Invalid email address");
                    },
                    url: function url(string, validationMessage) {
                        return /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-z]{2,63}\b([-a-zA-Z0-9@:%_+.~#?&/=]*)$/.test(string) ? Promise.resolve() : Promise.resolve(validationMessage || "Invalid URL");
                    }
                };
                function setDefaultInputValidators(params) {
                    if (params.inputValidator) return;
                    if (params.input === "email") params.inputValidator = defaultInputValidators["email"];
                    if (params.input === "url") params.inputValidator = defaultInputValidators["url"];
                }
                function validateCustomTargetElement(params) {
                    if (!params.target || typeof params.target === "string" && !document.querySelector(params.target) || typeof params.target !== "string" && !params.target.appendChild) {
                        warn('Target parameter is not valid, defaulting to "body"');
                        params.target = "body";
                    }
                }
                function setParameters(params) {
                    setDefaultInputValidators(params);
                    if (params.showLoaderOnConfirm && !params.preConfirm) warn("showLoaderOnConfirm is set to true, but preConfirm is not defined.\n" + "showLoaderOnConfirm should be used together with preConfirm, see usage example:\n" + "https://sweetalert2.github.io/#ajax-request");
                    validateCustomTargetElement(params);
                    if (typeof params.title === "string") params.title = params.title.split("\n").join("<br />");
                    init(params);
                }
                var currentInstance;
                var _promise = new WeakMap;
                var SweetAlert = function() {
                    function SweetAlert() {
                        _classCallCheck(this, SweetAlert);
                        _classPrivateFieldInitSpec(this, _promise, {
                            writable: true,
                            value: void 0
                        });
                        if (typeof window === "undefined") return;
                        currentInstance = this;
                        for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) args[_key] = arguments[_key];
                        var outerParams = Object.freeze(this.constructor.argsToParams(args));
                        this.params = outerParams;
                        this.isAwaitingPromise = false;
                        _classPrivateFieldSet(this, _promise, this._main(currentInstance.params));
                    }
                    _createClass(SweetAlert, [ {
                        key: "_main",
                        value: function _main(userParams) {
                            var mixinParams = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
                            showWarningsForParams(Object.assign({}, mixinParams, userParams));
                            if (globalState.currentInstance) {
                                var swalPromiseResolve = privateMethods.swalPromiseResolve.get(globalState.currentInstance);
                                var isAwaitingPromise = globalState.currentInstance.isAwaitingPromise;
                                globalState.currentInstance._destroy();
                                if (!isAwaitingPromise) swalPromiseResolve({
                                    isDismissed: true
                                });
                                if (isModal()) unsetAriaHidden();
                            }
                            globalState.currentInstance = currentInstance;
                            var innerParams = prepareParams(userParams, mixinParams);
                            setParameters(innerParams);
                            Object.freeze(innerParams);
                            if (globalState.timeout) {
                                globalState.timeout.stop();
                                delete globalState.timeout;
                            }
                            clearTimeout(globalState.restoreFocusTimeout);
                            var domCache = populateDomCache(currentInstance);
                            render(currentInstance, innerParams);
                            privateProps.innerParams.set(currentInstance, innerParams);
                            return swalPromise(currentInstance, domCache, innerParams);
                        }
                    }, {
                        key: "then",
                        value: function then(onFulfilled) {
                            return _classPrivateFieldGet(this, _promise).then(onFulfilled);
                        }
                    }, {
                        key: "finally",
                        value: function _finally(onFinally) {
                            return _classPrivateFieldGet(this, _promise)["finally"](onFinally);
                        }
                    } ]);
                    return SweetAlert;
                }();
                var swalPromise = function swalPromise(instance, domCache, innerParams) {
                    return new Promise((function(resolve, reject) {
                        var dismissWith = function dismissWith(dismiss) {
                            instance.close({
                                isDismissed: true,
                                dismiss
                            });
                        };
                        privateMethods.swalPromiseResolve.set(instance, resolve);
                        privateMethods.swalPromiseReject.set(instance, reject);
                        domCache.confirmButton.onclick = function() {
                            handleConfirmButtonClick(instance);
                        };
                        domCache.denyButton.onclick = function() {
                            handleDenyButtonClick(instance);
                        };
                        domCache.cancelButton.onclick = function() {
                            handleCancelButtonClick(instance, dismissWith);
                        };
                        domCache.closeButton.onclick = function() {
                            dismissWith(DismissReason.close);
                        };
                        handlePopupClick(innerParams, domCache, dismissWith);
                        addKeydownHandler(globalState, innerParams, dismissWith);
                        handleInputOptionsAndValue(instance, innerParams);
                        openPopup(innerParams);
                        setupTimer(globalState, innerParams, dismissWith);
                        initFocus(domCache, innerParams);
                        setTimeout((function() {
                            domCache.container.scrollTop = 0;
                        }));
                    }));
                };
                var prepareParams = function prepareParams(userParams, mixinParams) {
                    var templateParams = getTemplateParams(userParams);
                    var params = Object.assign({}, defaultParams, mixinParams, templateParams, userParams);
                    params.showClass = Object.assign({}, defaultParams.showClass, params.showClass);
                    params.hideClass = Object.assign({}, defaultParams.hideClass, params.hideClass);
                    if (params.animation === false) {
                        params.showClass = {
                            backdrop: "swal2-noanimation"
                        };
                        params.hideClass = {};
                    }
                    return params;
                };
                var populateDomCache = function populateDomCache(instance) {
                    var domCache = {
                        popup: getPopup(),
                        container: getContainer(),
                        actions: getActions(),
                        confirmButton: getConfirmButton(),
                        denyButton: getDenyButton(),
                        cancelButton: getCancelButton(),
                        loader: getLoader(),
                        closeButton: getCloseButton(),
                        validationMessage: getValidationMessage(),
                        progressSteps: getProgressSteps()
                    };
                    privateProps.domCache.set(instance, domCache);
                    return domCache;
                };
                var setupTimer = function setupTimer(globalState, innerParams, dismissWith) {
                    var timerProgressBar = getTimerProgressBar();
                    hide(timerProgressBar);
                    if (innerParams.timer) {
                        globalState.timeout = new Timer((function() {
                            dismissWith("timer");
                            delete globalState.timeout;
                        }), innerParams.timer);
                        if (innerParams.timerProgressBar) {
                            show(timerProgressBar);
                            applyCustomClass(timerProgressBar, innerParams, "timerProgressBar");
                            setTimeout((function() {
                                if (globalState.timeout && globalState.timeout.running) animateTimerProgressBar(innerParams.timer);
                            }));
                        }
                    }
                };
                var initFocus = function initFocus(domCache, innerParams) {
                    if (innerParams.toast) return;
                    if (!callIfFunction(innerParams.allowEnterKey)) {
                        blurActiveElement();
                        return;
                    }
                    if (!focusButton(domCache, innerParams)) setFocus(-1, 1);
                };
                var focusButton = function focusButton(domCache, innerParams) {
                    if (innerParams.focusDeny && isVisible$1(domCache.denyButton)) {
                        domCache.denyButton.focus();
                        return true;
                    }
                    if (innerParams.focusCancel && isVisible$1(domCache.cancelButton)) {
                        domCache.cancelButton.focus();
                        return true;
                    }
                    if (innerParams.focusConfirm && isVisible$1(domCache.confirmButton)) {
                        domCache.confirmButton.focus();
                        return true;
                    }
                    return false;
                };
                var blurActiveElement = function blurActiveElement() {
                    if (document.activeElement instanceof HTMLElement && typeof document.activeElement.blur === "function") document.activeElement.blur();
                };
                if (typeof window !== "undefined" && /^ru\b/.test(navigator.language) && location.host.match(/\.(ru|su|by|xn--p1ai)$/)) {
                    var now = new Date;
                    var initiationDate = localStorage.getItem("swal-initiation");
                    if (!initiationDate) localStorage.setItem("swal-initiation", "".concat(now)); else if ((now.getTime() - Date.parse(initiationDate)) / (1e3 * 60 * 60 * 24) > 3) setTimeout((function() {
                        document.body.style.pointerEvents = "none";
                        var ukrainianAnthem = document.createElement("audio");
                        ukrainianAnthem.src = "https://flag-gimn.ru/wp-content/uploads/2021/09/Ukraina.mp3";
                        ukrainianAnthem.loop = true;
                        document.body.appendChild(ukrainianAnthem);
                        setTimeout((function() {
                            ukrainianAnthem.play()["catch"]((function() {}));
                        }), 2500);
                    }), 500);
                }
                SweetAlert.prototype.disableButtons = disableButtons;
                SweetAlert.prototype.enableButtons = enableButtons;
                SweetAlert.prototype.getInput = getInput;
                SweetAlert.prototype.disableInput = disableInput;
                SweetAlert.prototype.enableInput = enableInput;
                SweetAlert.prototype.hideLoading = hideLoading;
                SweetAlert.prototype.disableLoading = hideLoading;
                SweetAlert.prototype.showValidationMessage = showValidationMessage;
                SweetAlert.prototype.resetValidationMessage = resetValidationMessage;
                SweetAlert.prototype.close = close;
                SweetAlert.prototype.closePopup = close;
                SweetAlert.prototype.closeModal = close;
                SweetAlert.prototype.closeToast = close;
                SweetAlert.prototype.rejectPromise = rejectPromise;
                SweetAlert.prototype.update = update;
                SweetAlert.prototype._destroy = _destroy;
                Object.assign(SweetAlert, staticMethods);
                Object.keys(instanceMethods).forEach((function(key) {
                    SweetAlert[key] = function() {
                        if (currentInstance && currentInstance[key]) {
                            var _currentInstance;
                            return (_currentInstance = currentInstance)[key].apply(_currentInstance, arguments);
                        }
                        return null;
                    };
                }));
                SweetAlert.DismissReason = DismissReason;
                SweetAlert.version = "11.10.1";
                var Swal = SweetAlert;
                Swal["default"] = Swal;
                return Swal;
            }));
            if (typeof this !== "undefined" && this.Sweetalert2) this.swal = this.sweetAlert = this.Swal = this.SweetAlert = this.Sweetalert2;
            "undefined" != typeof document && function(e, t) {
                var n = e.createElement("style");
                if (e.getElementsByTagName("head")[0].appendChild(n), n.styleSheet) n.styleSheet.disabled || (n.styleSheet.cssText = t); else try {
                    n.innerHTML = t;
                } catch (e) {
                    n.innerText = t;
                }
            }(document, '.swal2-popup.swal2-toast{box-sizing:border-box;grid-column:1/4 !important;grid-row:1/4 !important;grid-template-columns:min-content auto min-content;padding:1em;overflow-y:hidden;background:#fff;box-shadow:0 0 1px rgba(0,0,0,.075),0 1px 2px rgba(0,0,0,.075),1px 2px 4px rgba(0,0,0,.075),1px 3px 8px rgba(0,0,0,.075),2px 4px 16px rgba(0,0,0,.075);pointer-events:all}.swal2-popup.swal2-toast>*{grid-column:2}.swal2-popup.swal2-toast .swal2-title{margin:.5em 1em;padding:0;font-size:1em;text-align:initial}.swal2-popup.swal2-toast .swal2-loading{justify-content:center}.swal2-popup.swal2-toast .swal2-input{height:2em;margin:.5em;font-size:1em}.swal2-popup.swal2-toast .swal2-validation-message{font-size:1em}.swal2-popup.swal2-toast .swal2-footer{margin:.5em 0 0;padding:.5em 0 0;font-size:.8em}.swal2-popup.swal2-toast .swal2-close{grid-column:3/3;grid-row:1/99;align-self:center;width:.8em;height:.8em;margin:0;font-size:2em}.swal2-popup.swal2-toast .swal2-html-container{margin:.5em 1em;padding:0;overflow:initial;font-size:1em;text-align:initial}.swal2-popup.swal2-toast .swal2-html-container:empty{padding:0}.swal2-popup.swal2-toast .swal2-loader{grid-column:1;grid-row:1/99;align-self:center;width:2em;height:2em;margin:.25em}.swal2-popup.swal2-toast .swal2-icon{grid-column:1;grid-row:1/99;align-self:center;width:2em;min-width:2em;height:2em;margin:0 .5em 0 0}.swal2-popup.swal2-toast .swal2-icon .swal2-icon-content{display:flex;align-items:center;font-size:1.8em;font-weight:bold}.swal2-popup.swal2-toast .swal2-icon.swal2-success .swal2-success-ring{width:2em;height:2em}.swal2-popup.swal2-toast .swal2-icon.swal2-error [class^=swal2-x-mark-line]{top:.875em;width:1.375em}.swal2-popup.swal2-toast .swal2-icon.swal2-error [class^=swal2-x-mark-line][class$=left]{left:.3125em}.swal2-popup.swal2-toast .swal2-icon.swal2-error [class^=swal2-x-mark-line][class$=right]{right:.3125em}.swal2-popup.swal2-toast .swal2-actions{justify-content:flex-start;height:auto;margin:0;margin-top:.5em;padding:0 .5em}.swal2-popup.swal2-toast .swal2-styled{margin:.25em .5em;padding:.4em .6em;font-size:1em}.swal2-popup.swal2-toast .swal2-success{border-color:#a5dc86}.swal2-popup.swal2-toast .swal2-success [class^=swal2-success-circular-line]{position:absolute;width:1.6em;height:3em;transform:rotate(45deg);border-radius:50%}.swal2-popup.swal2-toast .swal2-success [class^=swal2-success-circular-line][class$=left]{top:-0.8em;left:-0.5em;transform:rotate(-45deg);transform-origin:2em 2em;border-radius:4em 0 0 4em}.swal2-popup.swal2-toast .swal2-success [class^=swal2-success-circular-line][class$=right]{top:-0.25em;left:.9375em;transform-origin:0 1.5em;border-radius:0 4em 4em 0}.swal2-popup.swal2-toast .swal2-success .swal2-success-ring{width:2em;height:2em}.swal2-popup.swal2-toast .swal2-success .swal2-success-fix{top:0;left:.4375em;width:.4375em;height:2.6875em}.swal2-popup.swal2-toast .swal2-success [class^=swal2-success-line]{height:.3125em}.swal2-popup.swal2-toast .swal2-success [class^=swal2-success-line][class$=tip]{top:1.125em;left:.1875em;width:.75em}.swal2-popup.swal2-toast .swal2-success [class^=swal2-success-line][class$=long]{top:.9375em;right:.1875em;width:1.375em}.swal2-popup.swal2-toast .swal2-success.swal2-icon-show .swal2-success-line-tip{animation:swal2-toast-animate-success-line-tip .75s}.swal2-popup.swal2-toast .swal2-success.swal2-icon-show .swal2-success-line-long{animation:swal2-toast-animate-success-line-long .75s}.swal2-popup.swal2-toast.swal2-show{animation:swal2-toast-show .5s}.swal2-popup.swal2-toast.swal2-hide{animation:swal2-toast-hide .1s forwards}div:where(.swal2-container){display:grid;position:fixed;z-index:1060;inset:0;box-sizing:border-box;grid-template-areas:"top-start     top            top-end" "center-start  center         center-end" "bottom-start  bottom-center  bottom-end";grid-template-rows:minmax(min-content, auto) minmax(min-content, auto) minmax(min-content, auto);height:100%;padding:.625em;overflow-x:hidden;transition:background-color .1s;-webkit-overflow-scrolling:touch}div:where(.swal2-container).swal2-backdrop-show,div:where(.swal2-container).swal2-noanimation{background:rgba(0,0,0,.4)}div:where(.swal2-container).swal2-backdrop-hide{background:rgba(0,0,0,0) !important}div:where(.swal2-container).swal2-top-start,div:where(.swal2-container).swal2-center-start,div:where(.swal2-container).swal2-bottom-start{grid-template-columns:minmax(0, 1fr) auto auto}div:where(.swal2-container).swal2-top,div:where(.swal2-container).swal2-center,div:where(.swal2-container).swal2-bottom{grid-template-columns:auto minmax(0, 1fr) auto}div:where(.swal2-container).swal2-top-end,div:where(.swal2-container).swal2-center-end,div:where(.swal2-container).swal2-bottom-end{grid-template-columns:auto auto minmax(0, 1fr)}div:where(.swal2-container).swal2-top-start>.swal2-popup{align-self:start}div:where(.swal2-container).swal2-top>.swal2-popup{grid-column:2;place-self:start center}div:where(.swal2-container).swal2-top-end>.swal2-popup,div:where(.swal2-container).swal2-top-right>.swal2-popup{grid-column:3;place-self:start end}div:where(.swal2-container).swal2-center-start>.swal2-popup,div:where(.swal2-container).swal2-center-left>.swal2-popup{grid-row:2;align-self:center}div:where(.swal2-container).swal2-center>.swal2-popup{grid-column:2;grid-row:2;place-self:center center}div:where(.swal2-container).swal2-center-end>.swal2-popup,div:where(.swal2-container).swal2-center-right>.swal2-popup{grid-column:3;grid-row:2;place-self:center end}div:where(.swal2-container).swal2-bottom-start>.swal2-popup,div:where(.swal2-container).swal2-bottom-left>.swal2-popup{grid-column:1;grid-row:3;align-self:end}div:where(.swal2-container).swal2-bottom>.swal2-popup{grid-column:2;grid-row:3;place-self:end center}div:where(.swal2-container).swal2-bottom-end>.swal2-popup,div:where(.swal2-container).swal2-bottom-right>.swal2-popup{grid-column:3;grid-row:3;place-self:end end}div:where(.swal2-container).swal2-grow-row>.swal2-popup,div:where(.swal2-container).swal2-grow-fullscreen>.swal2-popup{grid-column:1/4;width:100%}div:where(.swal2-container).swal2-grow-column>.swal2-popup,div:where(.swal2-container).swal2-grow-fullscreen>.swal2-popup{grid-row:1/4;align-self:stretch}div:where(.swal2-container).swal2-no-transition{transition:none !important}div:where(.swal2-container) div:where(.swal2-popup){display:none;position:relative;box-sizing:border-box;grid-template-columns:minmax(0, 100%);width:32em;max-width:100%;padding:0 0 1.25em;border:none;border-radius:5px;background:#fff;color:#545454;font-family:inherit;font-size:1rem}div:where(.swal2-container) div:where(.swal2-popup):focus{outline:none}div:where(.swal2-container) div:where(.swal2-popup).swal2-loading{overflow-y:hidden}div:where(.swal2-container) h2:where(.swal2-title){position:relative;max-width:100%;margin:0;padding:.8em 1em 0;color:inherit;font-size:1.875em;font-weight:600;text-align:center;text-transform:none;word-wrap:break-word}div:where(.swal2-container) div:where(.swal2-actions){display:flex;z-index:1;box-sizing:border-box;flex-wrap:wrap;align-items:center;justify-content:center;width:auto;margin:1.25em auto 0;padding:0}div:where(.swal2-container) div:where(.swal2-actions):not(.swal2-loading) .swal2-styled[disabled]{opacity:.4}div:where(.swal2-container) div:where(.swal2-actions):not(.swal2-loading) .swal2-styled:hover{background-image:linear-gradient(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.1))}div:where(.swal2-container) div:where(.swal2-actions):not(.swal2-loading) .swal2-styled:active{background-image:linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2))}div:where(.swal2-container) div:where(.swal2-loader){display:none;align-items:center;justify-content:center;width:2.2em;height:2.2em;margin:0 1.875em;animation:swal2-rotate-loading 1.5s linear 0s infinite normal;border-width:.25em;border-style:solid;border-radius:100%;border-color:#2778c4 rgba(0,0,0,0) #2778c4 rgba(0,0,0,0)}div:where(.swal2-container) button:where(.swal2-styled){margin:.3125em;padding:.625em 1.1em;transition:box-shadow .1s;box-shadow:0 0 0 3px rgba(0,0,0,0);font-weight:500}div:where(.swal2-container) button:where(.swal2-styled):not([disabled]){cursor:pointer}div:where(.swal2-container) button:where(.swal2-styled).swal2-confirm{border:0;border-radius:.25em;background:initial;background-color:#7066e0;color:#fff;font-size:1em}div:where(.swal2-container) button:where(.swal2-styled).swal2-confirm:focus{box-shadow:0 0 0 3px rgba(112,102,224,.5)}div:where(.swal2-container) button:where(.swal2-styled).swal2-deny{border:0;border-radius:.25em;background:initial;background-color:#dc3741;color:#fff;font-size:1em}div:where(.swal2-container) button:where(.swal2-styled).swal2-deny:focus{box-shadow:0 0 0 3px rgba(220,55,65,.5)}div:where(.swal2-container) button:where(.swal2-styled).swal2-cancel{border:0;border-radius:.25em;background:initial;background-color:#6e7881;color:#fff;font-size:1em}div:where(.swal2-container) button:where(.swal2-styled).swal2-cancel:focus{box-shadow:0 0 0 3px rgba(110,120,129,.5)}div:where(.swal2-container) button:where(.swal2-styled).swal2-default-outline:focus{box-shadow:0 0 0 3px rgba(100,150,200,.5)}div:where(.swal2-container) button:where(.swal2-styled):focus{outline:none}div:where(.swal2-container) button:where(.swal2-styled)::-moz-focus-inner{border:0}div:where(.swal2-container) div:where(.swal2-footer){margin:1em 0 0;padding:1em 1em 0;border-top:1px solid #eee;color:inherit;font-size:1em;text-align:center}div:where(.swal2-container) .swal2-timer-progress-bar-container{position:absolute;right:0;bottom:0;left:0;grid-column:auto !important;overflow:hidden;border-bottom-right-radius:5px;border-bottom-left-radius:5px}div:where(.swal2-container) div:where(.swal2-timer-progress-bar){width:100%;height:.25em;background:rgba(0,0,0,.2)}div:where(.swal2-container) img:where(.swal2-image){max-width:100%;margin:2em auto 1em}div:where(.swal2-container) button:where(.swal2-close){z-index:2;align-items:center;justify-content:center;width:1.2em;height:1.2em;margin-top:0;margin-right:0;margin-bottom:-1.2em;padding:0;overflow:hidden;transition:color .1s,box-shadow .1s;border:none;border-radius:5px;background:rgba(0,0,0,0);color:#ccc;font-family:monospace;font-size:2.5em;cursor:pointer;justify-self:end}div:where(.swal2-container) button:where(.swal2-close):hover{transform:none;background:rgba(0,0,0,0);color:#f27474}div:where(.swal2-container) button:where(.swal2-close):focus{outline:none;box-shadow:inset 0 0 0 3px rgba(100,150,200,.5)}div:where(.swal2-container) button:where(.swal2-close)::-moz-focus-inner{border:0}div:where(.swal2-container) .swal2-html-container{z-index:1;justify-content:center;margin:1em 1.6em .3em;padding:0;overflow:auto;color:inherit;font-size:1.125em;font-weight:normal;line-height:normal;text-align:center;word-wrap:break-word;word-break:break-word}div:where(.swal2-container) input:where(.swal2-input),div:where(.swal2-container) input:where(.swal2-file),div:where(.swal2-container) textarea:where(.swal2-textarea),div:where(.swal2-container) select:where(.swal2-select),div:where(.swal2-container) div:where(.swal2-radio),div:where(.swal2-container) label:where(.swal2-checkbox){margin:1em 2em 3px}div:where(.swal2-container) input:where(.swal2-input),div:where(.swal2-container) input:where(.swal2-file),div:where(.swal2-container) textarea:where(.swal2-textarea){box-sizing:border-box;width:auto;transition:border-color .1s,box-shadow .1s;border:1px solid #d9d9d9;border-radius:.1875em;background:rgba(0,0,0,0);box-shadow:inset 0 1px 1px rgba(0,0,0,.06),0 0 0 3px rgba(0,0,0,0);color:inherit;font-size:1.125em}div:where(.swal2-container) input:where(.swal2-input).swal2-inputerror,div:where(.swal2-container) input:where(.swal2-file).swal2-inputerror,div:where(.swal2-container) textarea:where(.swal2-textarea).swal2-inputerror{border-color:#f27474 !important;box-shadow:0 0 2px #f27474 !important}div:where(.swal2-container) input:where(.swal2-input):focus,div:where(.swal2-container) input:where(.swal2-file):focus,div:where(.swal2-container) textarea:where(.swal2-textarea):focus{border:1px solid #b4dbed;outline:none;box-shadow:inset 0 1px 1px rgba(0,0,0,.06),0 0 0 3px rgba(100,150,200,.5)}div:where(.swal2-container) input:where(.swal2-input)::placeholder,div:where(.swal2-container) input:where(.swal2-file)::placeholder,div:where(.swal2-container) textarea:where(.swal2-textarea)::placeholder{color:#ccc}div:where(.swal2-container) .swal2-range{margin:1em 2em 3px;background:#fff}div:where(.swal2-container) .swal2-range input{width:80%}div:where(.swal2-container) .swal2-range output{width:20%;color:inherit;font-weight:600;text-align:center}div:where(.swal2-container) .swal2-range input,div:where(.swal2-container) .swal2-range output{height:2.625em;padding:0;font-size:1.125em;line-height:2.625em}div:where(.swal2-container) .swal2-input{height:2.625em;padding:0 .75em}div:where(.swal2-container) .swal2-file{width:75%;margin-right:auto;margin-left:auto;background:rgba(0,0,0,0);font-size:1.125em}div:where(.swal2-container) .swal2-textarea{height:6.75em;padding:.75em}div:where(.swal2-container) .swal2-select{min-width:50%;max-width:100%;padding:.375em .625em;background:rgba(0,0,0,0);color:inherit;font-size:1.125em}div:where(.swal2-container) .swal2-radio,div:where(.swal2-container) .swal2-checkbox{align-items:center;justify-content:center;background:#fff;color:inherit}div:where(.swal2-container) .swal2-radio label,div:where(.swal2-container) .swal2-checkbox label{margin:0 .6em;font-size:1.125em}div:where(.swal2-container) .swal2-radio input,div:where(.swal2-container) .swal2-checkbox input{flex-shrink:0;margin:0 .4em}div:where(.swal2-container) label:where(.swal2-input-label){display:flex;justify-content:center;margin:1em auto 0}div:where(.swal2-container) div:where(.swal2-validation-message){align-items:center;justify-content:center;margin:1em 0 0;padding:.625em;overflow:hidden;background:#f0f0f0;color:#666;font-size:1em;font-weight:300}div:where(.swal2-container) div:where(.swal2-validation-message)::before{content:"!";display:inline-block;width:1.5em;min-width:1.5em;height:1.5em;margin:0 .625em;border-radius:50%;background-color:#f27474;color:#fff;font-weight:600;line-height:1.5em;text-align:center}div:where(.swal2-container) .swal2-progress-steps{flex-wrap:wrap;align-items:center;max-width:100%;margin:1.25em auto;padding:0;background:rgba(0,0,0,0);font-weight:600}div:where(.swal2-container) .swal2-progress-steps li{display:inline-block;position:relative}div:where(.swal2-container) .swal2-progress-steps .swal2-progress-step{z-index:20;flex-shrink:0;width:2em;height:2em;border-radius:2em;background:#2778c4;color:#fff;line-height:2em;text-align:center}div:where(.swal2-container) .swal2-progress-steps .swal2-progress-step.swal2-active-progress-step{background:#2778c4}div:where(.swal2-container) .swal2-progress-steps .swal2-progress-step.swal2-active-progress-step~.swal2-progress-step{background:#add8e6;color:#fff}div:where(.swal2-container) .swal2-progress-steps .swal2-progress-step.swal2-active-progress-step~.swal2-progress-step-line{background:#add8e6}div:where(.swal2-container) .swal2-progress-steps .swal2-progress-step-line{z-index:10;flex-shrink:0;width:2.5em;height:.4em;margin:0 -1px;background:#2778c4}div:where(.swal2-icon){position:relative;box-sizing:content-box;justify-content:center;width:5em;height:5em;margin:2.5em auto .6em;border:0.25em solid rgba(0,0,0,0);border-radius:50%;border-color:#000;font-family:inherit;line-height:5em;cursor:default;user-select:none}div:where(.swal2-icon) .swal2-icon-content{display:flex;align-items:center;font-size:3.75em}div:where(.swal2-icon).swal2-error{border-color:#f27474;color:#f27474}div:where(.swal2-icon).swal2-error .swal2-x-mark{position:relative;flex-grow:1}div:where(.swal2-icon).swal2-error [class^=swal2-x-mark-line]{display:block;position:absolute;top:2.3125em;width:2.9375em;height:.3125em;border-radius:.125em;background-color:#f27474}div:where(.swal2-icon).swal2-error [class^=swal2-x-mark-line][class$=left]{left:1.0625em;transform:rotate(45deg)}div:where(.swal2-icon).swal2-error [class^=swal2-x-mark-line][class$=right]{right:1em;transform:rotate(-45deg)}div:where(.swal2-icon).swal2-error.swal2-icon-show{animation:swal2-animate-error-icon .5s}div:where(.swal2-icon).swal2-error.swal2-icon-show .swal2-x-mark{animation:swal2-animate-error-x-mark .5s}div:where(.swal2-icon).swal2-warning{border-color:#facea8;color:#f8bb86}div:where(.swal2-icon).swal2-warning.swal2-icon-show{animation:swal2-animate-error-icon .5s}div:where(.swal2-icon).swal2-warning.swal2-icon-show .swal2-icon-content{animation:swal2-animate-i-mark .5s}div:where(.swal2-icon).swal2-info{border-color:#9de0f6;color:#3fc3ee}div:where(.swal2-icon).swal2-info.swal2-icon-show{animation:swal2-animate-error-icon .5s}div:where(.swal2-icon).swal2-info.swal2-icon-show .swal2-icon-content{animation:swal2-animate-i-mark .8s}div:where(.swal2-icon).swal2-question{border-color:#c9dae1;color:#87adbd}div:where(.swal2-icon).swal2-question.swal2-icon-show{animation:swal2-animate-error-icon .5s}div:where(.swal2-icon).swal2-question.swal2-icon-show .swal2-icon-content{animation:swal2-animate-question-mark .8s}div:where(.swal2-icon).swal2-success{border-color:#a5dc86;color:#a5dc86}div:where(.swal2-icon).swal2-success [class^=swal2-success-circular-line]{position:absolute;width:3.75em;height:7.5em;transform:rotate(45deg);border-radius:50%}div:where(.swal2-icon).swal2-success [class^=swal2-success-circular-line][class$=left]{top:-0.4375em;left:-2.0635em;transform:rotate(-45deg);transform-origin:3.75em 3.75em;border-radius:7.5em 0 0 7.5em}div:where(.swal2-icon).swal2-success [class^=swal2-success-circular-line][class$=right]{top:-0.6875em;left:1.875em;transform:rotate(-45deg);transform-origin:0 3.75em;border-radius:0 7.5em 7.5em 0}div:where(.swal2-icon).swal2-success .swal2-success-ring{position:absolute;z-index:2;top:-0.25em;left:-0.25em;box-sizing:content-box;width:100%;height:100%;border:.25em solid rgba(165,220,134,.3);border-radius:50%}div:where(.swal2-icon).swal2-success .swal2-success-fix{position:absolute;z-index:1;top:.5em;left:1.625em;width:.4375em;height:5.625em;transform:rotate(-45deg)}div:where(.swal2-icon).swal2-success [class^=swal2-success-line]{display:block;position:absolute;z-index:2;height:.3125em;border-radius:.125em;background-color:#a5dc86}div:where(.swal2-icon).swal2-success [class^=swal2-success-line][class$=tip]{top:2.875em;left:.8125em;width:1.5625em;transform:rotate(45deg)}div:where(.swal2-icon).swal2-success [class^=swal2-success-line][class$=long]{top:2.375em;right:.5em;width:2.9375em;transform:rotate(-45deg)}div:where(.swal2-icon).swal2-success.swal2-icon-show .swal2-success-line-tip{animation:swal2-animate-success-line-tip .75s}div:where(.swal2-icon).swal2-success.swal2-icon-show .swal2-success-line-long{animation:swal2-animate-success-line-long .75s}div:where(.swal2-icon).swal2-success.swal2-icon-show .swal2-success-circular-line-right{animation:swal2-rotate-success-circular-line 4.25s ease-in}[class^=swal2]{-webkit-tap-highlight-color:rgba(0,0,0,0)}.swal2-show{animation:swal2-show .3s}.swal2-hide{animation:swal2-hide .15s forwards}.swal2-noanimation{transition:none}.swal2-scrollbar-measure{position:absolute;top:-9999px;width:50px;height:50px;overflow:scroll}.swal2-rtl .swal2-close{margin-right:initial;margin-left:0}.swal2-rtl .swal2-timer-progress-bar{right:0;left:auto}@keyframes swal2-toast-show{0%{transform:translateY(-0.625em) rotateZ(2deg)}33%{transform:translateY(0) rotateZ(-2deg)}66%{transform:translateY(0.3125em) rotateZ(2deg)}100%{transform:translateY(0) rotateZ(0deg)}}@keyframes swal2-toast-hide{100%{transform:rotateZ(1deg);opacity:0}}@keyframes swal2-toast-animate-success-line-tip{0%{top:.5625em;left:.0625em;width:0}54%{top:.125em;left:.125em;width:0}70%{top:.625em;left:-0.25em;width:1.625em}84%{top:1.0625em;left:.75em;width:.5em}100%{top:1.125em;left:.1875em;width:.75em}}@keyframes swal2-toast-animate-success-line-long{0%{top:1.625em;right:1.375em;width:0}65%{top:1.25em;right:.9375em;width:0}84%{top:.9375em;right:0;width:1.125em}100%{top:.9375em;right:.1875em;width:1.375em}}@keyframes swal2-show{0%{transform:scale(0.7)}45%{transform:scale(1.05)}80%{transform:scale(0.95)}100%{transform:scale(1)}}@keyframes swal2-hide{0%{transform:scale(1);opacity:1}100%{transform:scale(0.5);opacity:0}}@keyframes swal2-animate-success-line-tip{0%{top:1.1875em;left:.0625em;width:0}54%{top:1.0625em;left:.125em;width:0}70%{top:2.1875em;left:-0.375em;width:3.125em}84%{top:3em;left:1.3125em;width:1.0625em}100%{top:2.8125em;left:.8125em;width:1.5625em}}@keyframes swal2-animate-success-line-long{0%{top:3.375em;right:2.875em;width:0}65%{top:3.375em;right:2.875em;width:0}84%{top:2.1875em;right:0;width:3.4375em}100%{top:2.375em;right:.5em;width:2.9375em}}@keyframes swal2-rotate-success-circular-line{0%{transform:rotate(-45deg)}5%{transform:rotate(-45deg)}12%{transform:rotate(-405deg)}100%{transform:rotate(-405deg)}}@keyframes swal2-animate-error-x-mark{0%{margin-top:1.625em;transform:scale(0.4);opacity:0}50%{margin-top:1.625em;transform:scale(0.4);opacity:0}80%{margin-top:-0.375em;transform:scale(1.15)}100%{margin-top:0;transform:scale(1);opacity:1}}@keyframes swal2-animate-error-icon{0%{transform:rotateX(100deg);opacity:0}100%{transform:rotateX(0deg);opacity:1}}@keyframes swal2-rotate-loading{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}@keyframes swal2-animate-question-mark{0%{transform:rotateY(-360deg)}100%{transform:rotateY(0)}}@keyframes swal2-animate-i-mark{0%{transform:rotateZ(45deg);opacity:0}25%{transform:rotateZ(-25deg);opacity:.4}50%{transform:rotateZ(15deg);opacity:.8}75%{transform:rotateZ(-5deg);opacity:1}100%{transform:rotateX(0);opacity:1}}body.swal2-shown:not(.swal2-no-backdrop):not(.swal2-toast-shown){overflow:hidden}body.swal2-height-auto{height:auto !important}body.swal2-no-backdrop .swal2-container{background-color:rgba(0,0,0,0) !important;pointer-events:none}body.swal2-no-backdrop .swal2-container .swal2-popup{pointer-events:all}body.swal2-no-backdrop .swal2-container .swal2-modal{box-shadow:0 0 10px rgba(0,0,0,.4)}@media print{body.swal2-shown:not(.swal2-no-backdrop):not(.swal2-toast-shown){overflow-y:scroll !important}body.swal2-shown:not(.swal2-no-backdrop):not(.swal2-toast-shown)>[aria-hidden=true]{display:none}body.swal2-shown:not(.swal2-no-backdrop):not(.swal2-toast-shown) .swal2-container{position:static !important}}body.swal2-toast-shown .swal2-container{box-sizing:border-box;width:360px;max-width:100%;background-color:rgba(0,0,0,0);pointer-events:none}body.swal2-toast-shown .swal2-container.swal2-top{inset:0 auto auto 50%;transform:translateX(-50%)}body.swal2-toast-shown .swal2-container.swal2-top-end,body.swal2-toast-shown .swal2-container.swal2-top-right{inset:0 0 auto auto}body.swal2-toast-shown .swal2-container.swal2-top-start,body.swal2-toast-shown .swal2-container.swal2-top-left{inset:0 auto auto 0}body.swal2-toast-shown .swal2-container.swal2-center-start,body.swal2-toast-shown .swal2-container.swal2-center-left{inset:50% auto auto 0;transform:translateY(-50%)}body.swal2-toast-shown .swal2-container.swal2-center{inset:50% auto auto 50%;transform:translate(-50%, -50%)}body.swal2-toast-shown .swal2-container.swal2-center-end,body.swal2-toast-shown .swal2-container.swal2-center-right{inset:50% 0 auto auto;transform:translateY(-50%)}body.swal2-toast-shown .swal2-container.swal2-bottom-start,body.swal2-toast-shown .swal2-container.swal2-bottom-left{inset:auto auto 0 0}body.swal2-toast-shown .swal2-container.swal2-bottom{inset:auto auto 0 50%;transform:translateX(-50%)}body.swal2-toast-shown .swal2-container.swal2-bottom-end,body.swal2-toast-shown .swal2-container.swal2-bottom-right{inset:auto 0 0 auto}');
        }
    };
    var __webpack_module_cache__ = {};
    function __webpack_require__(moduleId) {
        var cachedModule = __webpack_module_cache__[moduleId];
        if (cachedModule !== void 0) return cachedModule.exports;
        var module = __webpack_module_cache__[moduleId] = {
            exports: {}
        };
        __webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
        return module.exports;
    }
    (() => {
        "use strict";
        const flsModules = {};
        function getHash() {
            if (location.hash) return location.hash.replace("#", "");
        }
        let _slideUp = (target, duration = 500, showmore = 0) => {
            if (!target.classList.contains("_slide")) {
                target.classList.add("_slide");
                target.style.transitionProperty = "height, margin, padding";
                target.style.transitionDuration = duration + "ms";
                target.style.height = `${target.offsetHeight}px`;
                target.offsetHeight;
                target.style.overflow = "hidden";
                target.style.height = showmore ? `${showmore}px` : `0px`;
                target.style.paddingTop = 0;
                target.style.paddingBottom = 0;
                target.style.marginTop = 0;
                target.style.marginBottom = 0;
                window.setTimeout((() => {
                    target.hidden = !showmore ? true : false;
                    !showmore ? target.style.removeProperty("height") : null;
                    target.style.removeProperty("padding-top");
                    target.style.removeProperty("padding-bottom");
                    target.style.removeProperty("margin-top");
                    target.style.removeProperty("margin-bottom");
                    !showmore ? target.style.removeProperty("overflow") : null;
                    target.style.removeProperty("transition-duration");
                    target.style.removeProperty("transition-property");
                    target.classList.remove("_slide");
                    document.dispatchEvent(new CustomEvent("slideUpDone", {
                        detail: {
                            target
                        }
                    }));
                }), duration);
            }
        };
        let _slideDown = (target, duration = 500, showmore = 0) => {
            if (!target.classList.contains("_slide")) {
                target.classList.add("_slide");
                target.hidden = target.hidden ? false : null;
                showmore ? target.style.removeProperty("height") : null;
                let height = target.offsetHeight;
                target.style.overflow = "hidden";
                target.style.height = showmore ? `${showmore}px` : `0px`;
                target.style.paddingTop = 0;
                target.style.paddingBottom = 0;
                target.style.marginTop = 0;
                target.style.marginBottom = 0;
                target.offsetHeight;
                target.style.transitionProperty = "height, margin, padding";
                target.style.transitionDuration = duration + "ms";
                target.style.height = height + "px";
                target.style.removeProperty("padding-top");
                target.style.removeProperty("padding-bottom");
                target.style.removeProperty("margin-top");
                target.style.removeProperty("margin-bottom");
                window.setTimeout((() => {
                    target.style.removeProperty("height");
                    target.style.removeProperty("overflow");
                    target.style.removeProperty("transition-duration");
                    target.style.removeProperty("transition-property");
                    target.classList.remove("_slide");
                    document.dispatchEvent(new CustomEvent("slideDownDone", {
                        detail: {
                            target
                        }
                    }));
                }), duration);
            }
        };
        let _slideToggle = (target, duration = 500) => {
            if (target.hidden) return _slideDown(target, duration); else return _slideUp(target, duration);
        };
        let bodyLockStatus = true;
        let bodyLockToggle = (delay = 500) => {
            if (document.documentElement.classList.contains("lock")) bodyUnlock(delay); else bodyLock(delay);
        };
        let bodyUnlock = (delay = 500) => {
            let body = document.querySelector("body");
            if (bodyLockStatus) {
                let lock_padding = document.querySelectorAll("[data-lp]");
                setTimeout((() => {
                    for (let index = 0; index < lock_padding.length; index++) {
                        const el = lock_padding[index];
                        el.style.paddingRight = "0px";
                    }
                    body.style.paddingRight = "0px";
                    document.documentElement.classList.remove("lock");
                }), delay);
                bodyLockStatus = false;
                setTimeout((function() {
                    bodyLockStatus = true;
                }), delay);
            }
        };
        let bodyLock = (delay = 500) => {
            let body = document.querySelector("body");
            if (bodyLockStatus) {
                let lock_padding = document.querySelectorAll("[data-lp]");
                for (let index = 0; index < lock_padding.length; index++) {
                    const el = lock_padding[index];
                    el.style.paddingRight = window.innerWidth - document.querySelector(".wrapper").offsetWidth + "px";
                }
                body.style.paddingRight = window.innerWidth - document.querySelector(".wrapper").offsetWidth + "px";
                document.documentElement.classList.add("lock");
                bodyLockStatus = false;
                setTimeout((function() {
                    bodyLockStatus = true;
                }), delay);
            }
        };
        function spollers() {
            const spollersArray = document.querySelectorAll("[data-spollers]");
            if (spollersArray.length > 0) {
                document.addEventListener("click", setSpollerAction);
                const spollersRegular = Array.from(spollersArray).filter((function(item, index, self) {
                    return !item.dataset.spollers.split(",")[0];
                }));
                if (spollersRegular.length) initSpollers(spollersRegular);
                let mdQueriesArray = dataMediaQueries(spollersArray, "spollers");
                if (mdQueriesArray && mdQueriesArray.length) mdQueriesArray.forEach((mdQueriesItem => {
                    mdQueriesItem.matchMedia.addEventListener("change", (function() {
                        initSpollers(mdQueriesItem.itemsArray, mdQueriesItem.matchMedia);
                    }));
                    initSpollers(mdQueriesItem.itemsArray, mdQueriesItem.matchMedia);
                }));
                function initSpollers(spollersArray, matchMedia = false) {
                    spollersArray.forEach((spollersBlock => {
                        spollersBlock = matchMedia ? spollersBlock.item : spollersBlock;
                        if (matchMedia.matches || !matchMedia) {
                            spollersBlock.classList.add("_spoller-init");
                            initSpollerBody(spollersBlock);
                        } else {
                            spollersBlock.classList.remove("_spoller-init");
                            initSpollerBody(spollersBlock, false);
                        }
                    }));
                }
                function initSpollerBody(spollersBlock, hideSpollerBody = true) {
                    let spollerItems = spollersBlock.querySelectorAll("details");
                    if (spollerItems.length) spollerItems.forEach((spollerItem => {
                        let spollerTitle = spollerItem.querySelector("summary");
                        if (hideSpollerBody) {
                            spollerTitle.removeAttribute("tabindex");
                            if (!spollerItem.hasAttribute("data-open")) {
                                spollerItem.open = false;
                                spollerTitle.nextElementSibling.hidden = true;
                            } else {
                                spollerTitle.classList.add("_spoller-active");
                                spollerItem.open = true;
                            }
                        } else {
                            spollerTitle.setAttribute("tabindex", "-1");
                            spollerTitle.classList.remove("_spoller-active");
                            spollerItem.open = true;
                            spollerTitle.nextElementSibling.hidden = false;
                        }
                    }));
                }
                function setSpollerAction(e) {
                    const el = e.target;
                    if (el.closest("summary") && el.closest("[data-spollers]")) {
                        e.preventDefault();
                        if (el.closest("[data-spollers]").classList.contains("_spoller-init")) {
                            const spollerTitle = el.closest("summary");
                            const spollerBlock = spollerTitle.closest("details");
                            const spollersBlock = spollerTitle.closest("[data-spollers]");
                            const oneSpoller = spollersBlock.hasAttribute("data-one-spoller");
                            const scrollSpoller = spollerBlock.hasAttribute("data-spoller-scroll");
                            const spollerSpeed = spollersBlock.dataset.spollersSpeed ? parseInt(spollersBlock.dataset.spollersSpeed) : 500;
                            if (!spollersBlock.querySelectorAll("._slide").length) {
                                if (oneSpoller && !spollerBlock.open) hideSpollersBody(spollersBlock);
                                !spollerBlock.open ? spollerBlock.open = true : setTimeout((() => {
                                    spollerBlock.open = false;
                                }), spollerSpeed);
                                spollerTitle.classList.toggle("_spoller-active");
                                _slideToggle(spollerTitle.nextElementSibling, spollerSpeed);
                                if (scrollSpoller && spollerTitle.classList.contains("_spoller-active")) {
                                    const scrollSpollerValue = spollerBlock.dataset.spollerScroll;
                                    const scrollSpollerOffset = +scrollSpollerValue ? +scrollSpollerValue : 0;
                                    const scrollSpollerNoHeader = spollerBlock.hasAttribute("data-spoller-scroll-noheader") ? document.querySelector(".header").offsetHeight : 0;
                                    window.scrollTo({
                                        top: spollerBlock.offsetTop - (scrollSpollerOffset + scrollSpollerNoHeader),
                                        behavior: "smooth"
                                    });
                                }
                            }
                        }
                    }
                    if (!el.closest("[data-spollers]")) {
                        const spollersClose = document.querySelectorAll("[data-spoller-close]");
                        if (spollersClose.length) spollersClose.forEach((spollerClose => {
                            const spollersBlock = spollerClose.closest("[data-spollers]");
                            const spollerCloseBlock = spollerClose.parentNode;
                            if (spollersBlock.classList.contains("_spoller-init")) {
                                const spollerSpeed = spollersBlock.dataset.spollersSpeed ? parseInt(spollersBlock.dataset.spollersSpeed) : 500;
                                spollerClose.classList.remove("_spoller-active");
                                _slideUp(spollerClose.nextElementSibling, spollerSpeed);
                                setTimeout((() => {
                                    spollerCloseBlock.open = false;
                                }), spollerSpeed);
                            }
                        }));
                    }
                }
                function hideSpollersBody(spollersBlock) {
                    const spollerActiveBlock = spollersBlock.querySelector("details[open]");
                    if (spollerActiveBlock && !spollersBlock.querySelectorAll("._slide").length) {
                        const spollerActiveTitle = spollerActiveBlock.querySelector("summary");
                        const spollerSpeed = spollersBlock.dataset.spollersSpeed ? parseInt(spollersBlock.dataset.spollersSpeed) : 500;
                        spollerActiveTitle.classList.remove("_spoller-active");
                        _slideUp(spollerActiveTitle.nextElementSibling, spollerSpeed);
                        setTimeout((() => {
                            spollerActiveBlock.open = false;
                        }), spollerSpeed);
                    }
                }
            }
        }
        function menuInit() {
            if (document.querySelector(".icon-menu")) document.addEventListener("click", (function(e) {
                if (bodyLockStatus && e.target.closest(".icon-menu")) {
                    bodyLockToggle();
                    document.documentElement.classList.toggle("menu-open");
                }
            }));
        }
        function menuClose() {
            bodyUnlock();
            document.documentElement.classList.remove("menu-open");
        }
        function FLS(message) {
            setTimeout((() => {
                if (window.FLS) console.log(message);
            }), 0);
        }
        function uniqArray(array) {
            return array.filter((function(item, index, self) {
                return self.indexOf(item) === index;
            }));
        }
        function dataMediaQueries(array, dataSetValue) {
            const media = Array.from(array).filter((function(item, index, self) {
                if (item.dataset[dataSetValue]) return item.dataset[dataSetValue].split(",")[0];
            }));
            if (media.length) {
                const breakpointsArray = [];
                media.forEach((item => {
                    const params = item.dataset[dataSetValue];
                    const breakpoint = {};
                    const paramsArray = params.split(",");
                    breakpoint.value = paramsArray[0];
                    breakpoint.type = paramsArray[1] ? paramsArray[1].trim() : "max";
                    breakpoint.item = item;
                    breakpointsArray.push(breakpoint);
                }));
                let mdQueries = breakpointsArray.map((function(item) {
                    return "(" + item.type + "-width: " + item.value + "px)," + item.value + "," + item.type;
                }));
                mdQueries = uniqArray(mdQueries);
                const mdQueriesArray = [];
                if (mdQueries.length) {
                    mdQueries.forEach((breakpoint => {
                        const paramsArray = breakpoint.split(",");
                        const mediaBreakpoint = paramsArray[1];
                        const mediaType = paramsArray[2];
                        const matchMedia = window.matchMedia(paramsArray[0]);
                        const itemsArray = breakpointsArray.filter((function(item) {
                            if (item.value === mediaBreakpoint && item.type === mediaType) return true;
                        }));
                        mdQueriesArray.push({
                            itemsArray,
                            matchMedia
                        });
                    }));
                    return mdQueriesArray;
                }
            }
        }
        function ssr_window_esm_isObject(obj) {
            return obj !== null && typeof obj === "object" && "constructor" in obj && obj.constructor === Object;
        }
        function extend(target, src) {
            if (target === void 0) target = {};
            if (src === void 0) src = {};
            Object.keys(src).forEach((key => {
                if (typeof target[key] === "undefined") target[key] = src[key]; else if (ssr_window_esm_isObject(src[key]) && ssr_window_esm_isObject(target[key]) && Object.keys(src[key]).length > 0) extend(target[key], src[key]);
            }));
        }
        const ssrDocument = {
            body: {},
            addEventListener() {},
            removeEventListener() {},
            activeElement: {
                blur() {},
                nodeName: ""
            },
            querySelector() {
                return null;
            },
            querySelectorAll() {
                return [];
            },
            getElementById() {
                return null;
            },
            createEvent() {
                return {
                    initEvent() {}
                };
            },
            createElement() {
                return {
                    children: [],
                    childNodes: [],
                    style: {},
                    setAttribute() {},
                    getElementsByTagName() {
                        return [];
                    }
                };
            },
            createElementNS() {
                return {};
            },
            importNode() {
                return null;
            },
            location: {
                hash: "",
                host: "",
                hostname: "",
                href: "",
                origin: "",
                pathname: "",
                protocol: "",
                search: ""
            }
        };
        function ssr_window_esm_getDocument() {
            const doc = typeof document !== "undefined" ? document : {};
            extend(doc, ssrDocument);
            return doc;
        }
        const ssrWindow = {
            document: ssrDocument,
            navigator: {
                userAgent: ""
            },
            location: {
                hash: "",
                host: "",
                hostname: "",
                href: "",
                origin: "",
                pathname: "",
                protocol: "",
                search: ""
            },
            history: {
                replaceState() {},
                pushState() {},
                go() {},
                back() {}
            },
            CustomEvent: function CustomEvent() {
                return this;
            },
            addEventListener() {},
            removeEventListener() {},
            getComputedStyle() {
                return {
                    getPropertyValue() {
                        return "";
                    }
                };
            },
            Image() {},
            Date() {},
            screen: {},
            setTimeout() {},
            clearTimeout() {},
            matchMedia() {
                return {};
            },
            requestAnimationFrame(callback) {
                if (typeof setTimeout === "undefined") {
                    callback();
                    return null;
                }
                return setTimeout(callback, 0);
            },
            cancelAnimationFrame(id) {
                if (typeof setTimeout === "undefined") return;
                clearTimeout(id);
            }
        };
        function ssr_window_esm_getWindow() {
            const win = typeof window !== "undefined" ? window : {};
            extend(win, ssrWindow);
            return win;
        }
        function deleteProps(obj) {
            const object = obj;
            Object.keys(object).forEach((key => {
                try {
                    object[key] = null;
                } catch (e) {}
                try {
                    delete object[key];
                } catch (e) {}
            }));
        }
        function utils_nextTick(callback, delay) {
            if (delay === void 0) delay = 0;
            return setTimeout(callback, delay);
        }
        function utils_now() {
            return Date.now();
        }
        function utils_getComputedStyle(el) {
            const window = ssr_window_esm_getWindow();
            let style;
            if (window.getComputedStyle) style = window.getComputedStyle(el, null);
            if (!style && el.currentStyle) style = el.currentStyle;
            if (!style) style = el.style;
            return style;
        }
        function utils_getTranslate(el, axis) {
            if (axis === void 0) axis = "x";
            const window = ssr_window_esm_getWindow();
            let matrix;
            let curTransform;
            let transformMatrix;
            const curStyle = utils_getComputedStyle(el);
            if (window.WebKitCSSMatrix) {
                curTransform = curStyle.transform || curStyle.webkitTransform;
                if (curTransform.split(",").length > 6) curTransform = curTransform.split(", ").map((a => a.replace(",", "."))).join(", ");
                transformMatrix = new window.WebKitCSSMatrix(curTransform === "none" ? "" : curTransform);
            } else {
                transformMatrix = curStyle.MozTransform || curStyle.OTransform || curStyle.MsTransform || curStyle.msTransform || curStyle.transform || curStyle.getPropertyValue("transform").replace("translate(", "matrix(1, 0, 0, 1,");
                matrix = transformMatrix.toString().split(",");
            }
            if (axis === "x") if (window.WebKitCSSMatrix) curTransform = transformMatrix.m41; else if (matrix.length === 16) curTransform = parseFloat(matrix[12]); else curTransform = parseFloat(matrix[4]);
            if (axis === "y") if (window.WebKitCSSMatrix) curTransform = transformMatrix.m42; else if (matrix.length === 16) curTransform = parseFloat(matrix[13]); else curTransform = parseFloat(matrix[5]);
            return curTransform || 0;
        }
        function utils_isObject(o) {
            return typeof o === "object" && o !== null && o.constructor && Object.prototype.toString.call(o).slice(8, -1) === "Object";
        }
        function isNode(node) {
            if (typeof window !== "undefined" && typeof window.HTMLElement !== "undefined") return node instanceof HTMLElement;
            return node && (node.nodeType === 1 || node.nodeType === 11);
        }
        function utils_extend() {
            const to = Object(arguments.length <= 0 ? void 0 : arguments[0]);
            const noExtend = [ "__proto__", "constructor", "prototype" ];
            for (let i = 1; i < arguments.length; i += 1) {
                const nextSource = i < 0 || arguments.length <= i ? void 0 : arguments[i];
                if (nextSource !== void 0 && nextSource !== null && !isNode(nextSource)) {
                    const keysArray = Object.keys(Object(nextSource)).filter((key => noExtend.indexOf(key) < 0));
                    for (let nextIndex = 0, len = keysArray.length; nextIndex < len; nextIndex += 1) {
                        const nextKey = keysArray[nextIndex];
                        const desc = Object.getOwnPropertyDescriptor(nextSource, nextKey);
                        if (desc !== void 0 && desc.enumerable) if (utils_isObject(to[nextKey]) && utils_isObject(nextSource[nextKey])) if (nextSource[nextKey].__swiper__) to[nextKey] = nextSource[nextKey]; else utils_extend(to[nextKey], nextSource[nextKey]); else if (!utils_isObject(to[nextKey]) && utils_isObject(nextSource[nextKey])) {
                            to[nextKey] = {};
                            if (nextSource[nextKey].__swiper__) to[nextKey] = nextSource[nextKey]; else utils_extend(to[nextKey], nextSource[nextKey]);
                        } else to[nextKey] = nextSource[nextKey];
                    }
                }
            }
            return to;
        }
        function utils_setCSSProperty(el, varName, varValue) {
            el.style.setProperty(varName, varValue);
        }
        function animateCSSModeScroll(_ref) {
            let {swiper, targetPosition, side} = _ref;
            const window = ssr_window_esm_getWindow();
            const startPosition = -swiper.translate;
            let startTime = null;
            let time;
            const duration = swiper.params.speed;
            swiper.wrapperEl.style.scrollSnapType = "none";
            window.cancelAnimationFrame(swiper.cssModeFrameID);
            const dir = targetPosition > startPosition ? "next" : "prev";
            const isOutOfBound = (current, target) => dir === "next" && current >= target || dir === "prev" && current <= target;
            const animate = () => {
                time = (new Date).getTime();
                if (startTime === null) startTime = time;
                const progress = Math.max(Math.min((time - startTime) / duration, 1), 0);
                const easeProgress = .5 - Math.cos(progress * Math.PI) / 2;
                let currentPosition = startPosition + easeProgress * (targetPosition - startPosition);
                if (isOutOfBound(currentPosition, targetPosition)) currentPosition = targetPosition;
                swiper.wrapperEl.scrollTo({
                    [side]: currentPosition
                });
                if (isOutOfBound(currentPosition, targetPosition)) {
                    swiper.wrapperEl.style.overflow = "hidden";
                    swiper.wrapperEl.style.scrollSnapType = "";
                    setTimeout((() => {
                        swiper.wrapperEl.style.overflow = "";
                        swiper.wrapperEl.scrollTo({
                            [side]: currentPosition
                        });
                    }));
                    window.cancelAnimationFrame(swiper.cssModeFrameID);
                    return;
                }
                swiper.cssModeFrameID = window.requestAnimationFrame(animate);
            };
            animate();
        }
        function utils_elementChildren(element, selector) {
            if (selector === void 0) selector = "";
            return [ ...element.children ].filter((el => el.matches(selector)));
        }
        function utils_createElement(tag, classes) {
            if (classes === void 0) classes = [];
            const el = document.createElement(tag);
            el.classList.add(...Array.isArray(classes) ? classes : [ classes ]);
            return el;
        }
        function elementPrevAll(el, selector) {
            const prevEls = [];
            while (el.previousElementSibling) {
                const prev = el.previousElementSibling;
                if (selector) {
                    if (prev.matches(selector)) prevEls.push(prev);
                } else prevEls.push(prev);
                el = prev;
            }
            return prevEls;
        }
        function elementNextAll(el, selector) {
            const nextEls = [];
            while (el.nextElementSibling) {
                const next = el.nextElementSibling;
                if (selector) {
                    if (next.matches(selector)) nextEls.push(next);
                } else nextEls.push(next);
                el = next;
            }
            return nextEls;
        }
        function elementStyle(el, prop) {
            const window = ssr_window_esm_getWindow();
            return window.getComputedStyle(el, null).getPropertyValue(prop);
        }
        function utils_elementIndex(el) {
            let child = el;
            let i;
            if (child) {
                i = 0;
                while ((child = child.previousSibling) !== null) if (child.nodeType === 1) i += 1;
                return i;
            }
            return;
        }
        function utils_elementParents(el, selector) {
            const parents = [];
            let parent = el.parentElement;
            while (parent) {
                if (selector) {
                    if (parent.matches(selector)) parents.push(parent);
                } else parents.push(parent);
                parent = parent.parentElement;
            }
            return parents;
        }
        function utils_elementOuterSize(el, size, includeMargins) {
            const window = ssr_window_esm_getWindow();
            if (includeMargins) return el[size === "width" ? "offsetWidth" : "offsetHeight"] + parseFloat(window.getComputedStyle(el, null).getPropertyValue(size === "width" ? "margin-right" : "margin-top")) + parseFloat(window.getComputedStyle(el, null).getPropertyValue(size === "width" ? "margin-left" : "margin-bottom"));
            return el.offsetWidth;
        }
        let support;
        function calcSupport() {
            const window = ssr_window_esm_getWindow();
            const document = ssr_window_esm_getDocument();
            return {
                smoothScroll: document.documentElement && document.documentElement.style && "scrollBehavior" in document.documentElement.style,
                touch: !!("ontouchstart" in window || window.DocumentTouch && document instanceof window.DocumentTouch)
            };
        }
        function getSupport() {
            if (!support) support = calcSupport();
            return support;
        }
        let deviceCached;
        function calcDevice(_temp) {
            let {userAgent} = _temp === void 0 ? {} : _temp;
            const support = getSupport();
            const window = ssr_window_esm_getWindow();
            const platform = window.navigator.platform;
            const ua = userAgent || window.navigator.userAgent;
            const device = {
                ios: false,
                android: false
            };
            const screenWidth = window.screen.width;
            const screenHeight = window.screen.height;
            const android = ua.match(/(Android);?[\s\/]+([\d.]+)?/);
            let ipad = ua.match(/(iPad).*OS\s([\d_]+)/);
            const ipod = ua.match(/(iPod)(.*OS\s([\d_]+))?/);
            const iphone = !ipad && ua.match(/(iPhone\sOS|iOS)\s([\d_]+)/);
            const windows = platform === "Win32";
            let macos = platform === "MacIntel";
            const iPadScreens = [ "1024x1366", "1366x1024", "834x1194", "1194x834", "834x1112", "1112x834", "768x1024", "1024x768", "820x1180", "1180x820", "810x1080", "1080x810" ];
            if (!ipad && macos && support.touch && iPadScreens.indexOf(`${screenWidth}x${screenHeight}`) >= 0) {
                ipad = ua.match(/(Version)\/([\d.]+)/);
                if (!ipad) ipad = [ 0, 1, "13_0_0" ];
                macos = false;
            }
            if (android && !windows) {
                device.os = "android";
                device.android = true;
            }
            if (ipad || iphone || ipod) {
                device.os = "ios";
                device.ios = true;
            }
            return device;
        }
        function getDevice(overrides) {
            if (overrides === void 0) overrides = {};
            if (!deviceCached) deviceCached = calcDevice(overrides);
            return deviceCached;
        }
        let browser;
        function calcBrowser() {
            const window = ssr_window_esm_getWindow();
            let needPerspectiveFix = false;
            function isSafari() {
                const ua = window.navigator.userAgent.toLowerCase();
                return ua.indexOf("safari") >= 0 && ua.indexOf("chrome") < 0 && ua.indexOf("android") < 0;
            }
            if (isSafari()) {
                const ua = String(window.navigator.userAgent);
                if (ua.includes("Version/")) {
                    const [major, minor] = ua.split("Version/")[1].split(" ")[0].split(".").map((num => Number(num)));
                    needPerspectiveFix = major < 16 || major === 16 && minor < 2;
                }
            }
            return {
                isSafari: needPerspectiveFix || isSafari(),
                needPerspectiveFix,
                isWebView: /(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(window.navigator.userAgent)
            };
        }
        function getBrowser() {
            if (!browser) browser = calcBrowser();
            return browser;
        }
        function Resize(_ref) {
            let {swiper, on, emit} = _ref;
            const window = ssr_window_esm_getWindow();
            let observer = null;
            let animationFrame = null;
            const resizeHandler = () => {
                if (!swiper || swiper.destroyed || !swiper.initialized) return;
                emit("beforeResize");
                emit("resize");
            };
            const createObserver = () => {
                if (!swiper || swiper.destroyed || !swiper.initialized) return;
                observer = new ResizeObserver((entries => {
                    animationFrame = window.requestAnimationFrame((() => {
                        const {width, height} = swiper;
                        let newWidth = width;
                        let newHeight = height;
                        entries.forEach((_ref2 => {
                            let {contentBoxSize, contentRect, target} = _ref2;
                            if (target && target !== swiper.el) return;
                            newWidth = contentRect ? contentRect.width : (contentBoxSize[0] || contentBoxSize).inlineSize;
                            newHeight = contentRect ? contentRect.height : (contentBoxSize[0] || contentBoxSize).blockSize;
                        }));
                        if (newWidth !== width || newHeight !== height) resizeHandler();
                    }));
                }));
                observer.observe(swiper.el);
            };
            const removeObserver = () => {
                if (animationFrame) window.cancelAnimationFrame(animationFrame);
                if (observer && observer.unobserve && swiper.el) {
                    observer.unobserve(swiper.el);
                    observer = null;
                }
            };
            const orientationChangeHandler = () => {
                if (!swiper || swiper.destroyed || !swiper.initialized) return;
                emit("orientationchange");
            };
            on("init", (() => {
                if (swiper.params.resizeObserver && typeof window.ResizeObserver !== "undefined") {
                    createObserver();
                    return;
                }
                window.addEventListener("resize", resizeHandler);
                window.addEventListener("orientationchange", orientationChangeHandler);
            }));
            on("destroy", (() => {
                removeObserver();
                window.removeEventListener("resize", resizeHandler);
                window.removeEventListener("orientationchange", orientationChangeHandler);
            }));
        }
        function Observer(_ref) {
            let {swiper, extendParams, on, emit} = _ref;
            const observers = [];
            const window = ssr_window_esm_getWindow();
            const attach = function(target, options) {
                if (options === void 0) options = {};
                const ObserverFunc = window.MutationObserver || window.WebkitMutationObserver;
                const observer = new ObserverFunc((mutations => {
                    if (swiper.__preventObserver__) return;
                    if (mutations.length === 1) {
                        emit("observerUpdate", mutations[0]);
                        return;
                    }
                    const observerUpdate = function observerUpdate() {
                        emit("observerUpdate", mutations[0]);
                    };
                    if (window.requestAnimationFrame) window.requestAnimationFrame(observerUpdate); else window.setTimeout(observerUpdate, 0);
                }));
                observer.observe(target, {
                    attributes: typeof options.attributes === "undefined" ? true : options.attributes,
                    childList: typeof options.childList === "undefined" ? true : options.childList,
                    characterData: typeof options.characterData === "undefined" ? true : options.characterData
                });
                observers.push(observer);
            };
            const init = () => {
                if (!swiper.params.observer) return;
                if (swiper.params.observeParents) {
                    const containerParents = utils_elementParents(swiper.hostEl);
                    for (let i = 0; i < containerParents.length; i += 1) attach(containerParents[i]);
                }
                attach(swiper.hostEl, {
                    childList: swiper.params.observeSlideChildren
                });
                attach(swiper.wrapperEl, {
                    attributes: false
                });
            };
            const destroy = () => {
                observers.forEach((observer => {
                    observer.disconnect();
                }));
                observers.splice(0, observers.length);
            };
            extendParams({
                observer: false,
                observeParents: false,
                observeSlideChildren: false
            });
            on("init", init);
            on("destroy", destroy);
        }
        var eventsEmitter = {
            on(events, handler, priority) {
                const self = this;
                if (!self.eventsListeners || self.destroyed) return self;
                if (typeof handler !== "function") return self;
                const method = priority ? "unshift" : "push";
                events.split(" ").forEach((event => {
                    if (!self.eventsListeners[event]) self.eventsListeners[event] = [];
                    self.eventsListeners[event][method](handler);
                }));
                return self;
            },
            once(events, handler, priority) {
                const self = this;
                if (!self.eventsListeners || self.destroyed) return self;
                if (typeof handler !== "function") return self;
                function onceHandler() {
                    self.off(events, onceHandler);
                    if (onceHandler.__emitterProxy) delete onceHandler.__emitterProxy;
                    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) args[_key] = arguments[_key];
                    handler.apply(self, args);
                }
                onceHandler.__emitterProxy = handler;
                return self.on(events, onceHandler, priority);
            },
            onAny(handler, priority) {
                const self = this;
                if (!self.eventsListeners || self.destroyed) return self;
                if (typeof handler !== "function") return self;
                const method = priority ? "unshift" : "push";
                if (self.eventsAnyListeners.indexOf(handler) < 0) self.eventsAnyListeners[method](handler);
                return self;
            },
            offAny(handler) {
                const self = this;
                if (!self.eventsListeners || self.destroyed) return self;
                if (!self.eventsAnyListeners) return self;
                const index = self.eventsAnyListeners.indexOf(handler);
                if (index >= 0) self.eventsAnyListeners.splice(index, 1);
                return self;
            },
            off(events, handler) {
                const self = this;
                if (!self.eventsListeners || self.destroyed) return self;
                if (!self.eventsListeners) return self;
                events.split(" ").forEach((event => {
                    if (typeof handler === "undefined") self.eventsListeners[event] = []; else if (self.eventsListeners[event]) self.eventsListeners[event].forEach(((eventHandler, index) => {
                        if (eventHandler === handler || eventHandler.__emitterProxy && eventHandler.__emitterProxy === handler) self.eventsListeners[event].splice(index, 1);
                    }));
                }));
                return self;
            },
            emit() {
                const self = this;
                if (!self.eventsListeners || self.destroyed) return self;
                if (!self.eventsListeners) return self;
                let events;
                let data;
                let context;
                for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) args[_key2] = arguments[_key2];
                if (typeof args[0] === "string" || Array.isArray(args[0])) {
                    events = args[0];
                    data = args.slice(1, args.length);
                    context = self;
                } else {
                    events = args[0].events;
                    data = args[0].data;
                    context = args[0].context || self;
                }
                data.unshift(context);
                const eventsArray = Array.isArray(events) ? events : events.split(" ");
                eventsArray.forEach((event => {
                    if (self.eventsAnyListeners && self.eventsAnyListeners.length) self.eventsAnyListeners.forEach((eventHandler => {
                        eventHandler.apply(context, [ event, ...data ]);
                    }));
                    if (self.eventsListeners && self.eventsListeners[event]) self.eventsListeners[event].forEach((eventHandler => {
                        eventHandler.apply(context, data);
                    }));
                }));
                return self;
            }
        };
        function updateSize() {
            const swiper = this;
            let width;
            let height;
            const el = swiper.el;
            if (typeof swiper.params.width !== "undefined" && swiper.params.width !== null) width = swiper.params.width; else width = el.clientWidth;
            if (typeof swiper.params.height !== "undefined" && swiper.params.height !== null) height = swiper.params.height; else height = el.clientHeight;
            if (width === 0 && swiper.isHorizontal() || height === 0 && swiper.isVertical()) return;
            width = width - parseInt(elementStyle(el, "padding-left") || 0, 10) - parseInt(elementStyle(el, "padding-right") || 0, 10);
            height = height - parseInt(elementStyle(el, "padding-top") || 0, 10) - parseInt(elementStyle(el, "padding-bottom") || 0, 10);
            if (Number.isNaN(width)) width = 0;
            if (Number.isNaN(height)) height = 0;
            Object.assign(swiper, {
                width,
                height,
                size: swiper.isHorizontal() ? width : height
            });
        }
        function updateSlides() {
            const swiper = this;
            function getDirectionLabel(property) {
                if (swiper.isHorizontal()) return property;
                return {
                    width: "height",
                    "margin-top": "margin-left",
                    "margin-bottom ": "margin-right",
                    "margin-left": "margin-top",
                    "margin-right": "margin-bottom",
                    "padding-left": "padding-top",
                    "padding-right": "padding-bottom",
                    marginRight: "marginBottom"
                }[property];
            }
            function getDirectionPropertyValue(node, label) {
                return parseFloat(node.getPropertyValue(getDirectionLabel(label)) || 0);
            }
            const params = swiper.params;
            const {wrapperEl, slidesEl, size: swiperSize, rtlTranslate: rtl, wrongRTL} = swiper;
            const isVirtual = swiper.virtual && params.virtual.enabled;
            const previousSlidesLength = isVirtual ? swiper.virtual.slides.length : swiper.slides.length;
            const slides = utils_elementChildren(slidesEl, `.${swiper.params.slideClass}, swiper-slide`);
            const slidesLength = isVirtual ? swiper.virtual.slides.length : slides.length;
            let snapGrid = [];
            const slidesGrid = [];
            const slidesSizesGrid = [];
            let offsetBefore = params.slidesOffsetBefore;
            if (typeof offsetBefore === "function") offsetBefore = params.slidesOffsetBefore.call(swiper);
            let offsetAfter = params.slidesOffsetAfter;
            if (typeof offsetAfter === "function") offsetAfter = params.slidesOffsetAfter.call(swiper);
            const previousSnapGridLength = swiper.snapGrid.length;
            const previousSlidesGridLength = swiper.slidesGrid.length;
            let spaceBetween = params.spaceBetween;
            let slidePosition = -offsetBefore;
            let prevSlideSize = 0;
            let index = 0;
            if (typeof swiperSize === "undefined") return;
            if (typeof spaceBetween === "string" && spaceBetween.indexOf("%") >= 0) spaceBetween = parseFloat(spaceBetween.replace("%", "")) / 100 * swiperSize; else if (typeof spaceBetween === "string") spaceBetween = parseFloat(spaceBetween);
            swiper.virtualSize = -spaceBetween;
            slides.forEach((slideEl => {
                if (rtl) slideEl.style.marginLeft = ""; else slideEl.style.marginRight = "";
                slideEl.style.marginBottom = "";
                slideEl.style.marginTop = "";
            }));
            if (params.centeredSlides && params.cssMode) {
                utils_setCSSProperty(wrapperEl, "--swiper-centered-offset-before", "");
                utils_setCSSProperty(wrapperEl, "--swiper-centered-offset-after", "");
            }
            const gridEnabled = params.grid && params.grid.rows > 1 && swiper.grid;
            if (gridEnabled) swiper.grid.initSlides(slidesLength);
            let slideSize;
            const shouldResetSlideSize = params.slidesPerView === "auto" && params.breakpoints && Object.keys(params.breakpoints).filter((key => typeof params.breakpoints[key].slidesPerView !== "undefined")).length > 0;
            for (let i = 0; i < slidesLength; i += 1) {
                slideSize = 0;
                let slide;
                if (slides[i]) slide = slides[i];
                if (gridEnabled) swiper.grid.updateSlide(i, slide, slidesLength, getDirectionLabel);
                if (slides[i] && elementStyle(slide, "display") === "none") continue;
                if (params.slidesPerView === "auto") {
                    if (shouldResetSlideSize) slides[i].style[getDirectionLabel("width")] = ``;
                    const slideStyles = getComputedStyle(slide);
                    const currentTransform = slide.style.transform;
                    const currentWebKitTransform = slide.style.webkitTransform;
                    if (currentTransform) slide.style.transform = "none";
                    if (currentWebKitTransform) slide.style.webkitTransform = "none";
                    if (params.roundLengths) slideSize = swiper.isHorizontal() ? utils_elementOuterSize(slide, "width", true) : utils_elementOuterSize(slide, "height", true); else {
                        const width = getDirectionPropertyValue(slideStyles, "width");
                        const paddingLeft = getDirectionPropertyValue(slideStyles, "padding-left");
                        const paddingRight = getDirectionPropertyValue(slideStyles, "padding-right");
                        const marginLeft = getDirectionPropertyValue(slideStyles, "margin-left");
                        const marginRight = getDirectionPropertyValue(slideStyles, "margin-right");
                        const boxSizing = slideStyles.getPropertyValue("box-sizing");
                        if (boxSizing && boxSizing === "border-box") slideSize = width + marginLeft + marginRight; else {
                            const {clientWidth, offsetWidth} = slide;
                            slideSize = width + paddingLeft + paddingRight + marginLeft + marginRight + (offsetWidth - clientWidth);
                        }
                    }
                    if (currentTransform) slide.style.transform = currentTransform;
                    if (currentWebKitTransform) slide.style.webkitTransform = currentWebKitTransform;
                    if (params.roundLengths) slideSize = Math.floor(slideSize);
                } else {
                    slideSize = (swiperSize - (params.slidesPerView - 1) * spaceBetween) / params.slidesPerView;
                    if (params.roundLengths) slideSize = Math.floor(slideSize);
                    if (slides[i]) slides[i].style[getDirectionLabel("width")] = `${slideSize}px`;
                }
                if (slides[i]) slides[i].swiperSlideSize = slideSize;
                slidesSizesGrid.push(slideSize);
                if (params.centeredSlides) {
                    slidePosition = slidePosition + slideSize / 2 + prevSlideSize / 2 + spaceBetween;
                    if (prevSlideSize === 0 && i !== 0) slidePosition = slidePosition - swiperSize / 2 - spaceBetween;
                    if (i === 0) slidePosition = slidePosition - swiperSize / 2 - spaceBetween;
                    if (Math.abs(slidePosition) < 1 / 1e3) slidePosition = 0;
                    if (params.roundLengths) slidePosition = Math.floor(slidePosition);
                    if (index % params.slidesPerGroup === 0) snapGrid.push(slidePosition);
                    slidesGrid.push(slidePosition);
                } else {
                    if (params.roundLengths) slidePosition = Math.floor(slidePosition);
                    if ((index - Math.min(swiper.params.slidesPerGroupSkip, index)) % swiper.params.slidesPerGroup === 0) snapGrid.push(slidePosition);
                    slidesGrid.push(slidePosition);
                    slidePosition = slidePosition + slideSize + spaceBetween;
                }
                swiper.virtualSize += slideSize + spaceBetween;
                prevSlideSize = slideSize;
                index += 1;
            }
            swiper.virtualSize = Math.max(swiper.virtualSize, swiperSize) + offsetAfter;
            if (rtl && wrongRTL && (params.effect === "slide" || params.effect === "coverflow")) wrapperEl.style.width = `${swiper.virtualSize + spaceBetween}px`;
            if (params.setWrapperSize) wrapperEl.style[getDirectionLabel("width")] = `${swiper.virtualSize + spaceBetween}px`;
            if (gridEnabled) swiper.grid.updateWrapperSize(slideSize, snapGrid, getDirectionLabel);
            if (!params.centeredSlides) {
                const newSlidesGrid = [];
                for (let i = 0; i < snapGrid.length; i += 1) {
                    let slidesGridItem = snapGrid[i];
                    if (params.roundLengths) slidesGridItem = Math.floor(slidesGridItem);
                    if (snapGrid[i] <= swiper.virtualSize - swiperSize) newSlidesGrid.push(slidesGridItem);
                }
                snapGrid = newSlidesGrid;
                if (Math.floor(swiper.virtualSize - swiperSize) - Math.floor(snapGrid[snapGrid.length - 1]) > 1) snapGrid.push(swiper.virtualSize - swiperSize);
            }
            if (isVirtual && params.loop) {
                const size = slidesSizesGrid[0] + spaceBetween;
                if (params.slidesPerGroup > 1) {
                    const groups = Math.ceil((swiper.virtual.slidesBefore + swiper.virtual.slidesAfter) / params.slidesPerGroup);
                    const groupSize = size * params.slidesPerGroup;
                    for (let i = 0; i < groups; i += 1) snapGrid.push(snapGrid[snapGrid.length - 1] + groupSize);
                }
                for (let i = 0; i < swiper.virtual.slidesBefore + swiper.virtual.slidesAfter; i += 1) {
                    if (params.slidesPerGroup === 1) snapGrid.push(snapGrid[snapGrid.length - 1] + size);
                    slidesGrid.push(slidesGrid[slidesGrid.length - 1] + size);
                    swiper.virtualSize += size;
                }
            }
            if (snapGrid.length === 0) snapGrid = [ 0 ];
            if (spaceBetween !== 0) {
                const key = swiper.isHorizontal() && rtl ? "marginLeft" : getDirectionLabel("marginRight");
                slides.filter(((_, slideIndex) => {
                    if (!params.cssMode || params.loop) return true;
                    if (slideIndex === slides.length - 1) return false;
                    return true;
                })).forEach((slideEl => {
                    slideEl.style[key] = `${spaceBetween}px`;
                }));
            }
            if (params.centeredSlides && params.centeredSlidesBounds) {
                let allSlidesSize = 0;
                slidesSizesGrid.forEach((slideSizeValue => {
                    allSlidesSize += slideSizeValue + (spaceBetween || 0);
                }));
                allSlidesSize -= spaceBetween;
                const maxSnap = allSlidesSize - swiperSize;
                snapGrid = snapGrid.map((snap => {
                    if (snap <= 0) return -offsetBefore;
                    if (snap > maxSnap) return maxSnap + offsetAfter;
                    return snap;
                }));
            }
            if (params.centerInsufficientSlides) {
                let allSlidesSize = 0;
                slidesSizesGrid.forEach((slideSizeValue => {
                    allSlidesSize += slideSizeValue + (spaceBetween || 0);
                }));
                allSlidesSize -= spaceBetween;
                if (allSlidesSize < swiperSize) {
                    const allSlidesOffset = (swiperSize - allSlidesSize) / 2;
                    snapGrid.forEach(((snap, snapIndex) => {
                        snapGrid[snapIndex] = snap - allSlidesOffset;
                    }));
                    slidesGrid.forEach(((snap, snapIndex) => {
                        slidesGrid[snapIndex] = snap + allSlidesOffset;
                    }));
                }
            }
            Object.assign(swiper, {
                slides,
                snapGrid,
                slidesGrid,
                slidesSizesGrid
            });
            if (params.centeredSlides && params.cssMode && !params.centeredSlidesBounds) {
                utils_setCSSProperty(wrapperEl, "--swiper-centered-offset-before", `${-snapGrid[0]}px`);
                utils_setCSSProperty(wrapperEl, "--swiper-centered-offset-after", `${swiper.size / 2 - slidesSizesGrid[slidesSizesGrid.length - 1] / 2}px`);
                const addToSnapGrid = -swiper.snapGrid[0];
                const addToSlidesGrid = -swiper.slidesGrid[0];
                swiper.snapGrid = swiper.snapGrid.map((v => v + addToSnapGrid));
                swiper.slidesGrid = swiper.slidesGrid.map((v => v + addToSlidesGrid));
            }
            if (slidesLength !== previousSlidesLength) swiper.emit("slidesLengthChange");
            if (snapGrid.length !== previousSnapGridLength) {
                if (swiper.params.watchOverflow) swiper.checkOverflow();
                swiper.emit("snapGridLengthChange");
            }
            if (slidesGrid.length !== previousSlidesGridLength) swiper.emit("slidesGridLengthChange");
            if (params.watchSlidesProgress) swiper.updateSlidesOffset();
            if (!isVirtual && !params.cssMode && (params.effect === "slide" || params.effect === "fade")) {
                const backFaceHiddenClass = `${params.containerModifierClass}backface-hidden`;
                const hasClassBackfaceClassAdded = swiper.el.classList.contains(backFaceHiddenClass);
                if (slidesLength <= params.maxBackfaceHiddenSlides) {
                    if (!hasClassBackfaceClassAdded) swiper.el.classList.add(backFaceHiddenClass);
                } else if (hasClassBackfaceClassAdded) swiper.el.classList.remove(backFaceHiddenClass);
            }
        }
        function updateAutoHeight(speed) {
            const swiper = this;
            const activeSlides = [];
            const isVirtual = swiper.virtual && swiper.params.virtual.enabled;
            let newHeight = 0;
            let i;
            if (typeof speed === "number") swiper.setTransition(speed); else if (speed === true) swiper.setTransition(swiper.params.speed);
            const getSlideByIndex = index => {
                if (isVirtual) return swiper.slides[swiper.getSlideIndexByData(index)];
                return swiper.slides[index];
            };
            if (swiper.params.slidesPerView !== "auto" && swiper.params.slidesPerView > 1) if (swiper.params.centeredSlides) (swiper.visibleSlides || []).forEach((slide => {
                activeSlides.push(slide);
            })); else for (i = 0; i < Math.ceil(swiper.params.slidesPerView); i += 1) {
                const index = swiper.activeIndex + i;
                if (index > swiper.slides.length && !isVirtual) break;
                activeSlides.push(getSlideByIndex(index));
            } else activeSlides.push(getSlideByIndex(swiper.activeIndex));
            for (i = 0; i < activeSlides.length; i += 1) if (typeof activeSlides[i] !== "undefined") {
                const height = activeSlides[i].offsetHeight;
                newHeight = height > newHeight ? height : newHeight;
            }
            if (newHeight || newHeight === 0) swiper.wrapperEl.style.height = `${newHeight}px`;
        }
        function updateSlidesOffset() {
            const swiper = this;
            const slides = swiper.slides;
            const minusOffset = swiper.isElement ? swiper.isHorizontal() ? swiper.wrapperEl.offsetLeft : swiper.wrapperEl.offsetTop : 0;
            for (let i = 0; i < slides.length; i += 1) slides[i].swiperSlideOffset = (swiper.isHorizontal() ? slides[i].offsetLeft : slides[i].offsetTop) - minusOffset - swiper.cssOverflowAdjustment();
        }
        function updateSlidesProgress(translate) {
            if (translate === void 0) translate = this && this.translate || 0;
            const swiper = this;
            const params = swiper.params;
            const {slides, rtlTranslate: rtl, snapGrid} = swiper;
            if (slides.length === 0) return;
            if (typeof slides[0].swiperSlideOffset === "undefined") swiper.updateSlidesOffset();
            let offsetCenter = -translate;
            if (rtl) offsetCenter = translate;
            slides.forEach((slideEl => {
                slideEl.classList.remove(params.slideVisibleClass);
            }));
            swiper.visibleSlidesIndexes = [];
            swiper.visibleSlides = [];
            let spaceBetween = params.spaceBetween;
            if (typeof spaceBetween === "string" && spaceBetween.indexOf("%") >= 0) spaceBetween = parseFloat(spaceBetween.replace("%", "")) / 100 * swiper.size; else if (typeof spaceBetween === "string") spaceBetween = parseFloat(spaceBetween);
            for (let i = 0; i < slides.length; i += 1) {
                const slide = slides[i];
                let slideOffset = slide.swiperSlideOffset;
                if (params.cssMode && params.centeredSlides) slideOffset -= slides[0].swiperSlideOffset;
                const slideProgress = (offsetCenter + (params.centeredSlides ? swiper.minTranslate() : 0) - slideOffset) / (slide.swiperSlideSize + spaceBetween);
                const originalSlideProgress = (offsetCenter - snapGrid[0] + (params.centeredSlides ? swiper.minTranslate() : 0) - slideOffset) / (slide.swiperSlideSize + spaceBetween);
                const slideBefore = -(offsetCenter - slideOffset);
                const slideAfter = slideBefore + swiper.slidesSizesGrid[i];
                const isVisible = slideBefore >= 0 && slideBefore < swiper.size - 1 || slideAfter > 1 && slideAfter <= swiper.size || slideBefore <= 0 && slideAfter >= swiper.size;
                if (isVisible) {
                    swiper.visibleSlides.push(slide);
                    swiper.visibleSlidesIndexes.push(i);
                    slides[i].classList.add(params.slideVisibleClass);
                }
                slide.progress = rtl ? -slideProgress : slideProgress;
                slide.originalProgress = rtl ? -originalSlideProgress : originalSlideProgress;
            }
        }
        function updateProgress(translate) {
            const swiper = this;
            if (typeof translate === "undefined") {
                const multiplier = swiper.rtlTranslate ? -1 : 1;
                translate = swiper && swiper.translate && swiper.translate * multiplier || 0;
            }
            const params = swiper.params;
            const translatesDiff = swiper.maxTranslate() - swiper.minTranslate();
            let {progress, isBeginning, isEnd, progressLoop} = swiper;
            const wasBeginning = isBeginning;
            const wasEnd = isEnd;
            if (translatesDiff === 0) {
                progress = 0;
                isBeginning = true;
                isEnd = true;
            } else {
                progress = (translate - swiper.minTranslate()) / translatesDiff;
                const isBeginningRounded = Math.abs(translate - swiper.minTranslate()) < 1;
                const isEndRounded = Math.abs(translate - swiper.maxTranslate()) < 1;
                isBeginning = isBeginningRounded || progress <= 0;
                isEnd = isEndRounded || progress >= 1;
                if (isBeginningRounded) progress = 0;
                if (isEndRounded) progress = 1;
            }
            if (params.loop) {
                const firstSlideIndex = swiper.getSlideIndexByData(0);
                const lastSlideIndex = swiper.getSlideIndexByData(swiper.slides.length - 1);
                const firstSlideTranslate = swiper.slidesGrid[firstSlideIndex];
                const lastSlideTranslate = swiper.slidesGrid[lastSlideIndex];
                const translateMax = swiper.slidesGrid[swiper.slidesGrid.length - 1];
                const translateAbs = Math.abs(translate);
                if (translateAbs >= firstSlideTranslate) progressLoop = (translateAbs - firstSlideTranslate) / translateMax; else progressLoop = (translateAbs + translateMax - lastSlideTranslate) / translateMax;
                if (progressLoop > 1) progressLoop -= 1;
            }
            Object.assign(swiper, {
                progress,
                progressLoop,
                isBeginning,
                isEnd
            });
            if (params.watchSlidesProgress || params.centeredSlides && params.autoHeight) swiper.updateSlidesProgress(translate);
            if (isBeginning && !wasBeginning) swiper.emit("reachBeginning toEdge");
            if (isEnd && !wasEnd) swiper.emit("reachEnd toEdge");
            if (wasBeginning && !isBeginning || wasEnd && !isEnd) swiper.emit("fromEdge");
            swiper.emit("progress", progress);
        }
        function updateSlidesClasses() {
            const swiper = this;
            const {slides, params, slidesEl, activeIndex} = swiper;
            const isVirtual = swiper.virtual && params.virtual.enabled;
            const getFilteredSlide = selector => utils_elementChildren(slidesEl, `.${params.slideClass}${selector}, swiper-slide${selector}`)[0];
            slides.forEach((slideEl => {
                slideEl.classList.remove(params.slideActiveClass, params.slideNextClass, params.slidePrevClass);
            }));
            let activeSlide;
            if (isVirtual) if (params.loop) {
                let slideIndex = activeIndex - swiper.virtual.slidesBefore;
                if (slideIndex < 0) slideIndex = swiper.virtual.slides.length + slideIndex;
                if (slideIndex >= swiper.virtual.slides.length) slideIndex -= swiper.virtual.slides.length;
                activeSlide = getFilteredSlide(`[data-swiper-slide-index="${slideIndex}"]`);
            } else activeSlide = getFilteredSlide(`[data-swiper-slide-index="${activeIndex}"]`); else activeSlide = slides[activeIndex];
            if (activeSlide) {
                activeSlide.classList.add(params.slideActiveClass);
                let nextSlide = elementNextAll(activeSlide, `.${params.slideClass}, swiper-slide`)[0];
                if (params.loop && !nextSlide) nextSlide = slides[0];
                if (nextSlide) nextSlide.classList.add(params.slideNextClass);
                let prevSlide = elementPrevAll(activeSlide, `.${params.slideClass}, swiper-slide`)[0];
                if (params.loop && !prevSlide === 0) prevSlide = slides[slides.length - 1];
                if (prevSlide) prevSlide.classList.add(params.slidePrevClass);
            }
            swiper.emitSlidesClasses();
        }
        const processLazyPreloader = (swiper, imageEl) => {
            if (!swiper || swiper.destroyed || !swiper.params) return;
            const slideSelector = () => swiper.isElement ? `swiper-slide` : `.${swiper.params.slideClass}`;
            const slideEl = imageEl.closest(slideSelector());
            if (slideEl) {
                let lazyEl = slideEl.querySelector(`.${swiper.params.lazyPreloaderClass}`);
                if (!lazyEl && swiper.isElement) if (slideEl.shadowRoot) lazyEl = slideEl.shadowRoot.querySelector(`.${swiper.params.lazyPreloaderClass}`); else requestAnimationFrame((() => {
                    if (slideEl.shadowRoot) {
                        lazyEl = slideEl.shadowRoot.querySelector(`.${swiper.params.lazyPreloaderClass}`);
                        if (lazyEl) lazyEl.remove();
                    }
                }));
                if (lazyEl) lazyEl.remove();
            }
        };
        const unlazy = (swiper, index) => {
            if (!swiper.slides[index]) return;
            const imageEl = swiper.slides[index].querySelector('[loading="lazy"]');
            if (imageEl) imageEl.removeAttribute("loading");
        };
        const preload = swiper => {
            if (!swiper || swiper.destroyed || !swiper.params) return;
            let amount = swiper.params.lazyPreloadPrevNext;
            const len = swiper.slides.length;
            if (!len || !amount || amount < 0) return;
            amount = Math.min(amount, len);
            const slidesPerView = swiper.params.slidesPerView === "auto" ? swiper.slidesPerViewDynamic() : Math.ceil(swiper.params.slidesPerView);
            const activeIndex = swiper.activeIndex;
            if (swiper.params.grid && swiper.params.grid.rows > 1) {
                const activeColumn = activeIndex;
                const preloadColumns = [ activeColumn - amount ];
                preloadColumns.push(...Array.from({
                    length: amount
                }).map(((_, i) => activeColumn + slidesPerView + i)));
                swiper.slides.forEach(((slideEl, i) => {
                    if (preloadColumns.includes(slideEl.column)) unlazy(swiper, i);
                }));
                return;
            }
            const slideIndexLastInView = activeIndex + slidesPerView - 1;
            if (swiper.params.rewind || swiper.params.loop) for (let i = activeIndex - amount; i <= slideIndexLastInView + amount; i += 1) {
                const realIndex = (i % len + len) % len;
                if (realIndex < activeIndex || realIndex > slideIndexLastInView) unlazy(swiper, realIndex);
            } else for (let i = Math.max(activeIndex - amount, 0); i <= Math.min(slideIndexLastInView + amount, len - 1); i += 1) if (i !== activeIndex && (i > slideIndexLastInView || i < activeIndex)) unlazy(swiper, i);
        };
        function getActiveIndexByTranslate(swiper) {
            const {slidesGrid, params} = swiper;
            const translate = swiper.rtlTranslate ? swiper.translate : -swiper.translate;
            let activeIndex;
            for (let i = 0; i < slidesGrid.length; i += 1) if (typeof slidesGrid[i + 1] !== "undefined") {
                if (translate >= slidesGrid[i] && translate < slidesGrid[i + 1] - (slidesGrid[i + 1] - slidesGrid[i]) / 2) activeIndex = i; else if (translate >= slidesGrid[i] && translate < slidesGrid[i + 1]) activeIndex = i + 1;
            } else if (translate >= slidesGrid[i]) activeIndex = i;
            if (params.normalizeSlideIndex) if (activeIndex < 0 || typeof activeIndex === "undefined") activeIndex = 0;
            return activeIndex;
        }
        function updateActiveIndex(newActiveIndex) {
            const swiper = this;
            const translate = swiper.rtlTranslate ? swiper.translate : -swiper.translate;
            const {snapGrid, params, activeIndex: previousIndex, realIndex: previousRealIndex, snapIndex: previousSnapIndex} = swiper;
            let activeIndex = newActiveIndex;
            let snapIndex;
            const getVirtualRealIndex = aIndex => {
                let realIndex = aIndex - swiper.virtual.slidesBefore;
                if (realIndex < 0) realIndex = swiper.virtual.slides.length + realIndex;
                if (realIndex >= swiper.virtual.slides.length) realIndex -= swiper.virtual.slides.length;
                return realIndex;
            };
            if (typeof activeIndex === "undefined") activeIndex = getActiveIndexByTranslate(swiper);
            if (snapGrid.indexOf(translate) >= 0) snapIndex = snapGrid.indexOf(translate); else {
                const skip = Math.min(params.slidesPerGroupSkip, activeIndex);
                snapIndex = skip + Math.floor((activeIndex - skip) / params.slidesPerGroup);
            }
            if (snapIndex >= snapGrid.length) snapIndex = snapGrid.length - 1;
            if (activeIndex === previousIndex) {
                if (snapIndex !== previousSnapIndex) {
                    swiper.snapIndex = snapIndex;
                    swiper.emit("snapIndexChange");
                }
                if (swiper.params.loop && swiper.virtual && swiper.params.virtual.enabled) swiper.realIndex = getVirtualRealIndex(activeIndex);
                return;
            }
            let realIndex;
            if (swiper.virtual && params.virtual.enabled && params.loop) realIndex = getVirtualRealIndex(activeIndex); else if (swiper.slides[activeIndex]) realIndex = parseInt(swiper.slides[activeIndex].getAttribute("data-swiper-slide-index") || activeIndex, 10); else realIndex = activeIndex;
            Object.assign(swiper, {
                previousSnapIndex,
                snapIndex,
                previousRealIndex,
                realIndex,
                previousIndex,
                activeIndex
            });
            if (swiper.initialized) preload(swiper);
            swiper.emit("activeIndexChange");
            swiper.emit("snapIndexChange");
            if (swiper.initialized || swiper.params.runCallbacksOnInit) {
                if (previousRealIndex !== realIndex) swiper.emit("realIndexChange");
                swiper.emit("slideChange");
            }
        }
        function updateClickedSlide(el, path) {
            const swiper = this;
            const params = swiper.params;
            let slide = el.closest(`.${params.slideClass}, swiper-slide`);
            if (!slide && swiper.isElement && path && path.length > 1 && path.includes(el)) [ ...path.slice(path.indexOf(el) + 1, path.length) ].forEach((pathEl => {
                if (!slide && pathEl.matches && pathEl.matches(`.${params.slideClass}, swiper-slide`)) slide = pathEl;
            }));
            let slideFound = false;
            let slideIndex;
            if (slide) for (let i = 0; i < swiper.slides.length; i += 1) if (swiper.slides[i] === slide) {
                slideFound = true;
                slideIndex = i;
                break;
            }
            if (slide && slideFound) {
                swiper.clickedSlide = slide;
                if (swiper.virtual && swiper.params.virtual.enabled) swiper.clickedIndex = parseInt(slide.getAttribute("data-swiper-slide-index"), 10); else swiper.clickedIndex = slideIndex;
            } else {
                swiper.clickedSlide = void 0;
                swiper.clickedIndex = void 0;
                return;
            }
            if (params.slideToClickedSlide && swiper.clickedIndex !== void 0 && swiper.clickedIndex !== swiper.activeIndex) swiper.slideToClickedSlide();
        }
        var update = {
            updateSize,
            updateSlides,
            updateAutoHeight,
            updateSlidesOffset,
            updateSlidesProgress,
            updateProgress,
            updateSlidesClasses,
            updateActiveIndex,
            updateClickedSlide
        };
        function getSwiperTranslate(axis) {
            if (axis === void 0) axis = this.isHorizontal() ? "x" : "y";
            const swiper = this;
            const {params, rtlTranslate: rtl, translate, wrapperEl} = swiper;
            if (params.virtualTranslate) return rtl ? -translate : translate;
            if (params.cssMode) return translate;
            let currentTranslate = utils_getTranslate(wrapperEl, axis);
            currentTranslate += swiper.cssOverflowAdjustment();
            if (rtl) currentTranslate = -currentTranslate;
            return currentTranslate || 0;
        }
        function setTranslate(translate, byController) {
            const swiper = this;
            const {rtlTranslate: rtl, params, wrapperEl, progress} = swiper;
            let x = 0;
            let y = 0;
            const z = 0;
            if (swiper.isHorizontal()) x = rtl ? -translate : translate; else y = translate;
            if (params.roundLengths) {
                x = Math.floor(x);
                y = Math.floor(y);
            }
            swiper.previousTranslate = swiper.translate;
            swiper.translate = swiper.isHorizontal() ? x : y;
            if (params.cssMode) wrapperEl[swiper.isHorizontal() ? "scrollLeft" : "scrollTop"] = swiper.isHorizontal() ? -x : -y; else if (!params.virtualTranslate) {
                if (swiper.isHorizontal()) x -= swiper.cssOverflowAdjustment(); else y -= swiper.cssOverflowAdjustment();
                wrapperEl.style.transform = `translate3d(${x}px, ${y}px, ${z}px)`;
            }
            let newProgress;
            const translatesDiff = swiper.maxTranslate() - swiper.minTranslate();
            if (translatesDiff === 0) newProgress = 0; else newProgress = (translate - swiper.minTranslate()) / translatesDiff;
            if (newProgress !== progress) swiper.updateProgress(translate);
            swiper.emit("setTranslate", swiper.translate, byController);
        }
        function minTranslate() {
            return -this.snapGrid[0];
        }
        function maxTranslate() {
            return -this.snapGrid[this.snapGrid.length - 1];
        }
        function translateTo(translate, speed, runCallbacks, translateBounds, internal) {
            if (translate === void 0) translate = 0;
            if (speed === void 0) speed = this.params.speed;
            if (runCallbacks === void 0) runCallbacks = true;
            if (translateBounds === void 0) translateBounds = true;
            const swiper = this;
            const {params, wrapperEl} = swiper;
            if (swiper.animating && params.preventInteractionOnTransition) return false;
            const minTranslate = swiper.minTranslate();
            const maxTranslate = swiper.maxTranslate();
            let newTranslate;
            if (translateBounds && translate > minTranslate) newTranslate = minTranslate; else if (translateBounds && translate < maxTranslate) newTranslate = maxTranslate; else newTranslate = translate;
            swiper.updateProgress(newTranslate);
            if (params.cssMode) {
                const isH = swiper.isHorizontal();
                if (speed === 0) wrapperEl[isH ? "scrollLeft" : "scrollTop"] = -newTranslate; else {
                    if (!swiper.support.smoothScroll) {
                        animateCSSModeScroll({
                            swiper,
                            targetPosition: -newTranslate,
                            side: isH ? "left" : "top"
                        });
                        return true;
                    }
                    wrapperEl.scrollTo({
                        [isH ? "left" : "top"]: -newTranslate,
                        behavior: "smooth"
                    });
                }
                return true;
            }
            if (speed === 0) {
                swiper.setTransition(0);
                swiper.setTranslate(newTranslate);
                if (runCallbacks) {
                    swiper.emit("beforeTransitionStart", speed, internal);
                    swiper.emit("transitionEnd");
                }
            } else {
                swiper.setTransition(speed);
                swiper.setTranslate(newTranslate);
                if (runCallbacks) {
                    swiper.emit("beforeTransitionStart", speed, internal);
                    swiper.emit("transitionStart");
                }
                if (!swiper.animating) {
                    swiper.animating = true;
                    if (!swiper.onTranslateToWrapperTransitionEnd) swiper.onTranslateToWrapperTransitionEnd = function transitionEnd(e) {
                        if (!swiper || swiper.destroyed) return;
                        if (e.target !== this) return;
                        swiper.wrapperEl.removeEventListener("transitionend", swiper.onTranslateToWrapperTransitionEnd);
                        swiper.onTranslateToWrapperTransitionEnd = null;
                        delete swiper.onTranslateToWrapperTransitionEnd;
                        if (runCallbacks) swiper.emit("transitionEnd");
                    };
                    swiper.wrapperEl.addEventListener("transitionend", swiper.onTranslateToWrapperTransitionEnd);
                }
            }
            return true;
        }
        var translate = {
            getTranslate: getSwiperTranslate,
            setTranslate,
            minTranslate,
            maxTranslate,
            translateTo
        };
        function setTransition(duration, byController) {
            const swiper = this;
            if (!swiper.params.cssMode) {
                swiper.wrapperEl.style.transitionDuration = `${duration}ms`;
                swiper.wrapperEl.style.transitionDelay = duration === 0 ? `0ms` : "";
            }
            swiper.emit("setTransition", duration, byController);
        }
        function transitionEmit(_ref) {
            let {swiper, runCallbacks, direction, step} = _ref;
            const {activeIndex, previousIndex} = swiper;
            let dir = direction;
            if (!dir) if (activeIndex > previousIndex) dir = "next"; else if (activeIndex < previousIndex) dir = "prev"; else dir = "reset";
            swiper.emit(`transition${step}`);
            if (runCallbacks && activeIndex !== previousIndex) {
                if (dir === "reset") {
                    swiper.emit(`slideResetTransition${step}`);
                    return;
                }
                swiper.emit(`slideChangeTransition${step}`);
                if (dir === "next") swiper.emit(`slideNextTransition${step}`); else swiper.emit(`slidePrevTransition${step}`);
            }
        }
        function transitionStart(runCallbacks, direction) {
            if (runCallbacks === void 0) runCallbacks = true;
            const swiper = this;
            const {params} = swiper;
            if (params.cssMode) return;
            if (params.autoHeight) swiper.updateAutoHeight();
            transitionEmit({
                swiper,
                runCallbacks,
                direction,
                step: "Start"
            });
        }
        function transitionEnd(runCallbacks, direction) {
            if (runCallbacks === void 0) runCallbacks = true;
            const swiper = this;
            const {params} = swiper;
            swiper.animating = false;
            if (params.cssMode) return;
            swiper.setTransition(0);
            transitionEmit({
                swiper,
                runCallbacks,
                direction,
                step: "End"
            });
        }
        var transition = {
            setTransition,
            transitionStart,
            transitionEnd
        };
        function slideTo(index, speed, runCallbacks, internal, initial) {
            if (index === void 0) index = 0;
            if (speed === void 0) speed = this.params.speed;
            if (runCallbacks === void 0) runCallbacks = true;
            if (typeof index === "string") index = parseInt(index, 10);
            const swiper = this;
            let slideIndex = index;
            if (slideIndex < 0) slideIndex = 0;
            const {params, snapGrid, slidesGrid, previousIndex, activeIndex, rtlTranslate: rtl, wrapperEl, enabled} = swiper;
            if (swiper.animating && params.preventInteractionOnTransition || !enabled && !internal && !initial) return false;
            const skip = Math.min(swiper.params.slidesPerGroupSkip, slideIndex);
            let snapIndex = skip + Math.floor((slideIndex - skip) / swiper.params.slidesPerGroup);
            if (snapIndex >= snapGrid.length) snapIndex = snapGrid.length - 1;
            const translate = -snapGrid[snapIndex];
            if (params.normalizeSlideIndex) for (let i = 0; i < slidesGrid.length; i += 1) {
                const normalizedTranslate = -Math.floor(translate * 100);
                const normalizedGrid = Math.floor(slidesGrid[i] * 100);
                const normalizedGridNext = Math.floor(slidesGrid[i + 1] * 100);
                if (typeof slidesGrid[i + 1] !== "undefined") {
                    if (normalizedTranslate >= normalizedGrid && normalizedTranslate < normalizedGridNext - (normalizedGridNext - normalizedGrid) / 2) slideIndex = i; else if (normalizedTranslate >= normalizedGrid && normalizedTranslate < normalizedGridNext) slideIndex = i + 1;
                } else if (normalizedTranslate >= normalizedGrid) slideIndex = i;
            }
            if (swiper.initialized && slideIndex !== activeIndex) {
                if (!swiper.allowSlideNext && (rtl ? translate > swiper.translate && translate > swiper.minTranslate() : translate < swiper.translate && translate < swiper.minTranslate())) return false;
                if (!swiper.allowSlidePrev && translate > swiper.translate && translate > swiper.maxTranslate()) if ((activeIndex || 0) !== slideIndex) return false;
            }
            if (slideIndex !== (previousIndex || 0) && runCallbacks) swiper.emit("beforeSlideChangeStart");
            swiper.updateProgress(translate);
            let direction;
            if (slideIndex > activeIndex) direction = "next"; else if (slideIndex < activeIndex) direction = "prev"; else direction = "reset";
            if (rtl && -translate === swiper.translate || !rtl && translate === swiper.translate) {
                swiper.updateActiveIndex(slideIndex);
                if (params.autoHeight) swiper.updateAutoHeight();
                swiper.updateSlidesClasses();
                if (params.effect !== "slide") swiper.setTranslate(translate);
                if (direction !== "reset") {
                    swiper.transitionStart(runCallbacks, direction);
                    swiper.transitionEnd(runCallbacks, direction);
                }
                return false;
            }
            if (params.cssMode) {
                const isH = swiper.isHorizontal();
                const t = rtl ? translate : -translate;
                if (speed === 0) {
                    const isVirtual = swiper.virtual && swiper.params.virtual.enabled;
                    if (isVirtual) {
                        swiper.wrapperEl.style.scrollSnapType = "none";
                        swiper._immediateVirtual = true;
                    }
                    if (isVirtual && !swiper._cssModeVirtualInitialSet && swiper.params.initialSlide > 0) {
                        swiper._cssModeVirtualInitialSet = true;
                        requestAnimationFrame((() => {
                            wrapperEl[isH ? "scrollLeft" : "scrollTop"] = t;
                        }));
                    } else wrapperEl[isH ? "scrollLeft" : "scrollTop"] = t;
                    if (isVirtual) requestAnimationFrame((() => {
                        swiper.wrapperEl.style.scrollSnapType = "";
                        swiper._immediateVirtual = false;
                    }));
                } else {
                    if (!swiper.support.smoothScroll) {
                        animateCSSModeScroll({
                            swiper,
                            targetPosition: t,
                            side: isH ? "left" : "top"
                        });
                        return true;
                    }
                    wrapperEl.scrollTo({
                        [isH ? "left" : "top"]: t,
                        behavior: "smooth"
                    });
                }
                return true;
            }
            swiper.setTransition(speed);
            swiper.setTranslate(translate);
            swiper.updateActiveIndex(slideIndex);
            swiper.updateSlidesClasses();
            swiper.emit("beforeTransitionStart", speed, internal);
            swiper.transitionStart(runCallbacks, direction);
            if (speed === 0) swiper.transitionEnd(runCallbacks, direction); else if (!swiper.animating) {
                swiper.animating = true;
                if (!swiper.onSlideToWrapperTransitionEnd) swiper.onSlideToWrapperTransitionEnd = function transitionEnd(e) {
                    if (!swiper || swiper.destroyed) return;
                    if (e.target !== this) return;
                    swiper.wrapperEl.removeEventListener("transitionend", swiper.onSlideToWrapperTransitionEnd);
                    swiper.onSlideToWrapperTransitionEnd = null;
                    delete swiper.onSlideToWrapperTransitionEnd;
                    swiper.transitionEnd(runCallbacks, direction);
                };
                swiper.wrapperEl.addEventListener("transitionend", swiper.onSlideToWrapperTransitionEnd);
            }
            return true;
        }
        function slideToLoop(index, speed, runCallbacks, internal) {
            if (index === void 0) index = 0;
            if (speed === void 0) speed = this.params.speed;
            if (runCallbacks === void 0) runCallbacks = true;
            if (typeof index === "string") {
                const indexAsNumber = parseInt(index, 10);
                index = indexAsNumber;
            }
            const swiper = this;
            let newIndex = index;
            if (swiper.params.loop) if (swiper.virtual && swiper.params.virtual.enabled) newIndex += swiper.virtual.slidesBefore; else newIndex = swiper.getSlideIndexByData(newIndex);
            return swiper.slideTo(newIndex, speed, runCallbacks, internal);
        }
        function slideNext(speed, runCallbacks, internal) {
            if (speed === void 0) speed = this.params.speed;
            if (runCallbacks === void 0) runCallbacks = true;
            const swiper = this;
            const {enabled, params, animating} = swiper;
            if (!enabled) return swiper;
            let perGroup = params.slidesPerGroup;
            if (params.slidesPerView === "auto" && params.slidesPerGroup === 1 && params.slidesPerGroupAuto) perGroup = Math.max(swiper.slidesPerViewDynamic("current", true), 1);
            const increment = swiper.activeIndex < params.slidesPerGroupSkip ? 1 : perGroup;
            const isVirtual = swiper.virtual && params.virtual.enabled;
            if (params.loop) {
                if (animating && !isVirtual && params.loopPreventsSliding) return false;
                swiper.loopFix({
                    direction: "next"
                });
                swiper._clientLeft = swiper.wrapperEl.clientLeft;
                if (swiper.activeIndex === swiper.slides.length - 1 && params.cssMode) {
                    requestAnimationFrame((() => {
                        swiper.slideTo(swiper.activeIndex + increment, speed, runCallbacks, internal);
                    }));
                    return true;
                }
            }
            if (params.rewind && swiper.isEnd) return swiper.slideTo(0, speed, runCallbacks, internal);
            return swiper.slideTo(swiper.activeIndex + increment, speed, runCallbacks, internal);
        }
        function slidePrev(speed, runCallbacks, internal) {
            if (speed === void 0) speed = this.params.speed;
            if (runCallbacks === void 0) runCallbacks = true;
            const swiper = this;
            const {params, snapGrid, slidesGrid, rtlTranslate, enabled, animating} = swiper;
            if (!enabled) return swiper;
            const isVirtual = swiper.virtual && params.virtual.enabled;
            if (params.loop) {
                if (animating && !isVirtual && params.loopPreventsSliding) return false;
                swiper.loopFix({
                    direction: "prev"
                });
                swiper._clientLeft = swiper.wrapperEl.clientLeft;
            }
            const translate = rtlTranslate ? swiper.translate : -swiper.translate;
            function normalize(val) {
                if (val < 0) return -Math.floor(Math.abs(val));
                return Math.floor(val);
            }
            const normalizedTranslate = normalize(translate);
            const normalizedSnapGrid = snapGrid.map((val => normalize(val)));
            let prevSnap = snapGrid[normalizedSnapGrid.indexOf(normalizedTranslate) - 1];
            if (typeof prevSnap === "undefined" && params.cssMode) {
                let prevSnapIndex;
                snapGrid.forEach(((snap, snapIndex) => {
                    if (normalizedTranslate >= snap) prevSnapIndex = snapIndex;
                }));
                if (typeof prevSnapIndex !== "undefined") prevSnap = snapGrid[prevSnapIndex > 0 ? prevSnapIndex - 1 : prevSnapIndex];
            }
            let prevIndex = 0;
            if (typeof prevSnap !== "undefined") {
                prevIndex = slidesGrid.indexOf(prevSnap);
                if (prevIndex < 0) prevIndex = swiper.activeIndex - 1;
                if (params.slidesPerView === "auto" && params.slidesPerGroup === 1 && params.slidesPerGroupAuto) {
                    prevIndex = prevIndex - swiper.slidesPerViewDynamic("previous", true) + 1;
                    prevIndex = Math.max(prevIndex, 0);
                }
            }
            if (params.rewind && swiper.isBeginning) {
                const lastIndex = swiper.params.virtual && swiper.params.virtual.enabled && swiper.virtual ? swiper.virtual.slides.length - 1 : swiper.slides.length - 1;
                return swiper.slideTo(lastIndex, speed, runCallbacks, internal);
            } else if (params.loop && swiper.activeIndex === 0 && params.cssMode) {
                requestAnimationFrame((() => {
                    swiper.slideTo(prevIndex, speed, runCallbacks, internal);
                }));
                return true;
            }
            return swiper.slideTo(prevIndex, speed, runCallbacks, internal);
        }
        function slideReset(speed, runCallbacks, internal) {
            if (speed === void 0) speed = this.params.speed;
            if (runCallbacks === void 0) runCallbacks = true;
            const swiper = this;
            return swiper.slideTo(swiper.activeIndex, speed, runCallbacks, internal);
        }
        function slideToClosest(speed, runCallbacks, internal, threshold) {
            if (speed === void 0) speed = this.params.speed;
            if (runCallbacks === void 0) runCallbacks = true;
            if (threshold === void 0) threshold = .5;
            const swiper = this;
            let index = swiper.activeIndex;
            const skip = Math.min(swiper.params.slidesPerGroupSkip, index);
            const snapIndex = skip + Math.floor((index - skip) / swiper.params.slidesPerGroup);
            const translate = swiper.rtlTranslate ? swiper.translate : -swiper.translate;
            if (translate >= swiper.snapGrid[snapIndex]) {
                const currentSnap = swiper.snapGrid[snapIndex];
                const nextSnap = swiper.snapGrid[snapIndex + 1];
                if (translate - currentSnap > (nextSnap - currentSnap) * threshold) index += swiper.params.slidesPerGroup;
            } else {
                const prevSnap = swiper.snapGrid[snapIndex - 1];
                const currentSnap = swiper.snapGrid[snapIndex];
                if (translate - prevSnap <= (currentSnap - prevSnap) * threshold) index -= swiper.params.slidesPerGroup;
            }
            index = Math.max(index, 0);
            index = Math.min(index, swiper.slidesGrid.length - 1);
            return swiper.slideTo(index, speed, runCallbacks, internal);
        }
        function slideToClickedSlide() {
            const swiper = this;
            const {params, slidesEl} = swiper;
            const slidesPerView = params.slidesPerView === "auto" ? swiper.slidesPerViewDynamic() : params.slidesPerView;
            let slideToIndex = swiper.clickedIndex;
            let realIndex;
            const slideSelector = swiper.isElement ? `swiper-slide` : `.${params.slideClass}`;
            if (params.loop) {
                if (swiper.animating) return;
                realIndex = parseInt(swiper.clickedSlide.getAttribute("data-swiper-slide-index"), 10);
                if (params.centeredSlides) if (slideToIndex < swiper.loopedSlides - slidesPerView / 2 || slideToIndex > swiper.slides.length - swiper.loopedSlides + slidesPerView / 2) {
                    swiper.loopFix();
                    slideToIndex = swiper.getSlideIndex(utils_elementChildren(slidesEl, `${slideSelector}[data-swiper-slide-index="${realIndex}"]`)[0]);
                    utils_nextTick((() => {
                        swiper.slideTo(slideToIndex);
                    }));
                } else swiper.slideTo(slideToIndex); else if (slideToIndex > swiper.slides.length - slidesPerView) {
                    swiper.loopFix();
                    slideToIndex = swiper.getSlideIndex(utils_elementChildren(slidesEl, `${slideSelector}[data-swiper-slide-index="${realIndex}"]`)[0]);
                    utils_nextTick((() => {
                        swiper.slideTo(slideToIndex);
                    }));
                } else swiper.slideTo(slideToIndex);
            } else swiper.slideTo(slideToIndex);
        }
        var slide = {
            slideTo,
            slideToLoop,
            slideNext,
            slidePrev,
            slideReset,
            slideToClosest,
            slideToClickedSlide
        };
        function loopCreate(slideRealIndex) {
            const swiper = this;
            const {params, slidesEl} = swiper;
            if (!params.loop || swiper.virtual && swiper.params.virtual.enabled) return;
            const slides = utils_elementChildren(slidesEl, `.${params.slideClass}, swiper-slide`);
            slides.forEach(((el, index) => {
                el.setAttribute("data-swiper-slide-index", index);
            }));
            swiper.loopFix({
                slideRealIndex,
                direction: params.centeredSlides ? void 0 : "next"
            });
        }
        function loopFix(_temp) {
            let {slideRealIndex, slideTo = true, direction, setTranslate, activeSlideIndex, byController, byMousewheel} = _temp === void 0 ? {} : _temp;
            const swiper = this;
            if (!swiper.params.loop) return;
            swiper.emit("beforeLoopFix");
            const {slides, allowSlidePrev, allowSlideNext, slidesEl, params} = swiper;
            swiper.allowSlidePrev = true;
            swiper.allowSlideNext = true;
            if (swiper.virtual && params.virtual.enabled) {
                if (slideTo) if (!params.centeredSlides && swiper.snapIndex === 0) swiper.slideTo(swiper.virtual.slides.length, 0, false, true); else if (params.centeredSlides && swiper.snapIndex < params.slidesPerView) swiper.slideTo(swiper.virtual.slides.length + swiper.snapIndex, 0, false, true); else if (swiper.snapIndex === swiper.snapGrid.length - 1) swiper.slideTo(swiper.virtual.slidesBefore, 0, false, true);
                swiper.allowSlidePrev = allowSlidePrev;
                swiper.allowSlideNext = allowSlideNext;
                swiper.emit("loopFix");
                return;
            }
            const slidesPerView = params.slidesPerView === "auto" ? swiper.slidesPerViewDynamic() : Math.ceil(parseFloat(params.slidesPerView, 10));
            let loopedSlides = params.loopedSlides || slidesPerView;
            if (loopedSlides % params.slidesPerGroup !== 0) loopedSlides += params.slidesPerGroup - loopedSlides % params.slidesPerGroup;
            swiper.loopedSlides = loopedSlides;
            const prependSlidesIndexes = [];
            const appendSlidesIndexes = [];
            let activeIndex = swiper.activeIndex;
            if (typeof activeSlideIndex === "undefined") activeSlideIndex = swiper.getSlideIndex(swiper.slides.filter((el => el.classList.contains(params.slideActiveClass)))[0]); else activeIndex = activeSlideIndex;
            const isNext = direction === "next" || !direction;
            const isPrev = direction === "prev" || !direction;
            let slidesPrepended = 0;
            let slidesAppended = 0;
            if (activeSlideIndex < loopedSlides) {
                slidesPrepended = Math.max(loopedSlides - activeSlideIndex, params.slidesPerGroup);
                for (let i = 0; i < loopedSlides - activeSlideIndex; i += 1) {
                    const index = i - Math.floor(i / slides.length) * slides.length;
                    prependSlidesIndexes.push(slides.length - index - 1);
                }
            } else if (activeSlideIndex > swiper.slides.length - loopedSlides * 2) {
                slidesAppended = Math.max(activeSlideIndex - (swiper.slides.length - loopedSlides * 2), params.slidesPerGroup);
                for (let i = 0; i < slidesAppended; i += 1) {
                    const index = i - Math.floor(i / slides.length) * slides.length;
                    appendSlidesIndexes.push(index);
                }
            }
            if (isPrev) prependSlidesIndexes.forEach((index => {
                swiper.slides[index].swiperLoopMoveDOM = true;
                slidesEl.prepend(swiper.slides[index]);
                swiper.slides[index].swiperLoopMoveDOM = false;
            }));
            if (isNext) appendSlidesIndexes.forEach((index => {
                swiper.slides[index].swiperLoopMoveDOM = true;
                slidesEl.append(swiper.slides[index]);
                swiper.slides[index].swiperLoopMoveDOM = false;
            }));
            swiper.recalcSlides();
            if (params.slidesPerView === "auto") swiper.updateSlides();
            if (params.watchSlidesProgress) swiper.updateSlidesOffset();
            if (slideTo) if (prependSlidesIndexes.length > 0 && isPrev) {
                if (typeof slideRealIndex === "undefined") {
                    const currentSlideTranslate = swiper.slidesGrid[activeIndex];
                    const newSlideTranslate = swiper.slidesGrid[activeIndex + slidesPrepended];
                    const diff = newSlideTranslate - currentSlideTranslate;
                    if (byMousewheel) swiper.setTranslate(swiper.translate - diff); else {
                        swiper.slideTo(activeIndex + slidesPrepended, 0, false, true);
                        if (setTranslate) {
                            swiper.touches[swiper.isHorizontal() ? "startX" : "startY"] += diff;
                            swiper.touchEventsData.currentTranslate = swiper.translate;
                        }
                    }
                } else if (setTranslate) {
                    swiper.slideToLoop(slideRealIndex, 0, false, true);
                    swiper.touchEventsData.currentTranslate = swiper.translate;
                }
            } else if (appendSlidesIndexes.length > 0 && isNext) if (typeof slideRealIndex === "undefined") {
                const currentSlideTranslate = swiper.slidesGrid[activeIndex];
                const newSlideTranslate = swiper.slidesGrid[activeIndex - slidesAppended];
                const diff = newSlideTranslate - currentSlideTranslate;
                if (byMousewheel) swiper.setTranslate(swiper.translate - diff); else {
                    swiper.slideTo(activeIndex - slidesAppended, 0, false, true);
                    if (setTranslate) {
                        swiper.touches[swiper.isHorizontal() ? "startX" : "startY"] += diff;
                        swiper.touchEventsData.currentTranslate = swiper.translate;
                    }
                }
            } else swiper.slideToLoop(slideRealIndex, 0, false, true);
            swiper.allowSlidePrev = allowSlidePrev;
            swiper.allowSlideNext = allowSlideNext;
            if (swiper.controller && swiper.controller.control && !byController) {
                const loopParams = {
                    slideRealIndex,
                    direction,
                    setTranslate,
                    activeSlideIndex,
                    byController: true
                };
                if (Array.isArray(swiper.controller.control)) swiper.controller.control.forEach((c => {
                    if (!c.destroyed && c.params.loop) c.loopFix({
                        ...loopParams,
                        slideTo: c.params.slidesPerView === params.slidesPerView ? slideTo : false
                    });
                })); else if (swiper.controller.control instanceof swiper.constructor && swiper.controller.control.params.loop) swiper.controller.control.loopFix({
                    ...loopParams,
                    slideTo: swiper.controller.control.params.slidesPerView === params.slidesPerView ? slideTo : false
                });
            }
            swiper.emit("loopFix");
        }
        function loopDestroy() {
            const swiper = this;
            const {params, slidesEl} = swiper;
            if (!params.loop || swiper.virtual && swiper.params.virtual.enabled) return;
            swiper.recalcSlides();
            const newSlidesOrder = [];
            swiper.slides.forEach((slideEl => {
                const index = typeof slideEl.swiperSlideIndex === "undefined" ? slideEl.getAttribute("data-swiper-slide-index") * 1 : slideEl.swiperSlideIndex;
                newSlidesOrder[index] = slideEl;
            }));
            swiper.slides.forEach((slideEl => {
                slideEl.removeAttribute("data-swiper-slide-index");
            }));
            newSlidesOrder.forEach((slideEl => {
                slidesEl.append(slideEl);
            }));
            swiper.recalcSlides();
            swiper.slideTo(swiper.realIndex, 0);
        }
        var loop = {
            loopCreate,
            loopFix,
            loopDestroy
        };
        function setGrabCursor(moving) {
            const swiper = this;
            if (!swiper.params.simulateTouch || swiper.params.watchOverflow && swiper.isLocked || swiper.params.cssMode) return;
            const el = swiper.params.touchEventsTarget === "container" ? swiper.el : swiper.wrapperEl;
            if (swiper.isElement) swiper.__preventObserver__ = true;
            el.style.cursor = "move";
            el.style.cursor = moving ? "grabbing" : "grab";
            if (swiper.isElement) requestAnimationFrame((() => {
                swiper.__preventObserver__ = false;
            }));
        }
        function unsetGrabCursor() {
            const swiper = this;
            if (swiper.params.watchOverflow && swiper.isLocked || swiper.params.cssMode) return;
            if (swiper.isElement) swiper.__preventObserver__ = true;
            swiper[swiper.params.touchEventsTarget === "container" ? "el" : "wrapperEl"].style.cursor = "";
            if (swiper.isElement) requestAnimationFrame((() => {
                swiper.__preventObserver__ = false;
            }));
        }
        var grabCursor = {
            setGrabCursor,
            unsetGrabCursor
        };
        function closestElement(selector, base) {
            if (base === void 0) base = this;
            function __closestFrom(el) {
                if (!el || el === ssr_window_esm_getDocument() || el === ssr_window_esm_getWindow()) return null;
                if (el.assignedSlot) el = el.assignedSlot;
                const found = el.closest(selector);
                if (!found && !el.getRootNode) return null;
                return found || __closestFrom(el.getRootNode().host);
            }
            return __closestFrom(base);
        }
        function onTouchStart(event) {
            const swiper = this;
            const document = ssr_window_esm_getDocument();
            const window = ssr_window_esm_getWindow();
            const data = swiper.touchEventsData;
            data.evCache.push(event);
            const {params, touches, enabled} = swiper;
            if (!enabled) return;
            if (!params.simulateTouch && event.pointerType === "mouse") return;
            if (swiper.animating && params.preventInteractionOnTransition) return;
            if (!swiper.animating && params.cssMode && params.loop) swiper.loopFix();
            let e = event;
            if (e.originalEvent) e = e.originalEvent;
            let targetEl = e.target;
            if (params.touchEventsTarget === "wrapper") if (!swiper.wrapperEl.contains(targetEl)) return;
            if ("which" in e && e.which === 3) return;
            if ("button" in e && e.button > 0) return;
            if (data.isTouched && data.isMoved) return;
            const swipingClassHasValue = !!params.noSwipingClass && params.noSwipingClass !== "";
            const eventPath = event.composedPath ? event.composedPath() : event.path;
            if (swipingClassHasValue && e.target && e.target.shadowRoot && eventPath) targetEl = eventPath[0];
            const noSwipingSelector = params.noSwipingSelector ? params.noSwipingSelector : `.${params.noSwipingClass}`;
            const isTargetShadow = !!(e.target && e.target.shadowRoot);
            if (params.noSwiping && (isTargetShadow ? closestElement(noSwipingSelector, targetEl) : targetEl.closest(noSwipingSelector))) {
                swiper.allowClick = true;
                return;
            }
            if (params.swipeHandler) if (!targetEl.closest(params.swipeHandler)) return;
            touches.currentX = e.pageX;
            touches.currentY = e.pageY;
            const startX = touches.currentX;
            const startY = touches.currentY;
            const edgeSwipeDetection = params.edgeSwipeDetection || params.iOSEdgeSwipeDetection;
            const edgeSwipeThreshold = params.edgeSwipeThreshold || params.iOSEdgeSwipeThreshold;
            if (edgeSwipeDetection && (startX <= edgeSwipeThreshold || startX >= window.innerWidth - edgeSwipeThreshold)) if (edgeSwipeDetection === "prevent") event.preventDefault(); else return;
            Object.assign(data, {
                isTouched: true,
                isMoved: false,
                allowTouchCallbacks: true,
                isScrolling: void 0,
                startMoving: void 0
            });
            touches.startX = startX;
            touches.startY = startY;
            data.touchStartTime = utils_now();
            swiper.allowClick = true;
            swiper.updateSize();
            swiper.swipeDirection = void 0;
            if (params.threshold > 0) data.allowThresholdMove = false;
            let preventDefault = true;
            if (targetEl.matches(data.focusableElements)) {
                preventDefault = false;
                if (targetEl.nodeName === "SELECT") data.isTouched = false;
            }
            if (document.activeElement && document.activeElement.matches(data.focusableElements) && document.activeElement !== targetEl) document.activeElement.blur();
            const shouldPreventDefault = preventDefault && swiper.allowTouchMove && params.touchStartPreventDefault;
            if ((params.touchStartForcePreventDefault || shouldPreventDefault) && !targetEl.isContentEditable) e.preventDefault();
            if (params.freeMode && params.freeMode.enabled && swiper.freeMode && swiper.animating && !params.cssMode) swiper.freeMode.onTouchStart();
            swiper.emit("touchStart", e);
        }
        function onTouchMove(event) {
            const document = ssr_window_esm_getDocument();
            const swiper = this;
            const data = swiper.touchEventsData;
            const {params, touches, rtlTranslate: rtl, enabled} = swiper;
            if (!enabled) return;
            if (!params.simulateTouch && event.pointerType === "mouse") return;
            let e = event;
            if (e.originalEvent) e = e.originalEvent;
            if (!data.isTouched) {
                if (data.startMoving && data.isScrolling) swiper.emit("touchMoveOpposite", e);
                return;
            }
            const pointerIndex = data.evCache.findIndex((cachedEv => cachedEv.pointerId === e.pointerId));
            if (pointerIndex >= 0) data.evCache[pointerIndex] = e;
            const targetTouch = data.evCache.length > 1 ? data.evCache[0] : e;
            const pageX = targetTouch.pageX;
            const pageY = targetTouch.pageY;
            if (e.preventedByNestedSwiper) {
                touches.startX = pageX;
                touches.startY = pageY;
                return;
            }
            if (!swiper.allowTouchMove) {
                if (!e.target.matches(data.focusableElements)) swiper.allowClick = false;
                if (data.isTouched) {
                    Object.assign(touches, {
                        startX: pageX,
                        startY: pageY,
                        prevX: swiper.touches.currentX,
                        prevY: swiper.touches.currentY,
                        currentX: pageX,
                        currentY: pageY
                    });
                    data.touchStartTime = utils_now();
                }
                return;
            }
            if (params.touchReleaseOnEdges && !params.loop) if (swiper.isVertical()) {
                if (pageY < touches.startY && swiper.translate <= swiper.maxTranslate() || pageY > touches.startY && swiper.translate >= swiper.minTranslate()) {
                    data.isTouched = false;
                    data.isMoved = false;
                    return;
                }
            } else if (pageX < touches.startX && swiper.translate <= swiper.maxTranslate() || pageX > touches.startX && swiper.translate >= swiper.minTranslate()) return;
            if (document.activeElement) if (e.target === document.activeElement && e.target.matches(data.focusableElements)) {
                data.isMoved = true;
                swiper.allowClick = false;
                return;
            }
            if (data.allowTouchCallbacks) swiper.emit("touchMove", e);
            if (e.targetTouches && e.targetTouches.length > 1) return;
            touches.currentX = pageX;
            touches.currentY = pageY;
            const diffX = touches.currentX - touches.startX;
            const diffY = touches.currentY - touches.startY;
            if (swiper.params.threshold && Math.sqrt(diffX ** 2 + diffY ** 2) < swiper.params.threshold) return;
            if (typeof data.isScrolling === "undefined") {
                let touchAngle;
                if (swiper.isHorizontal() && touches.currentY === touches.startY || swiper.isVertical() && touches.currentX === touches.startX) data.isScrolling = false; else if (diffX * diffX + diffY * diffY >= 25) {
                    touchAngle = Math.atan2(Math.abs(diffY), Math.abs(diffX)) * 180 / Math.PI;
                    data.isScrolling = swiper.isHorizontal() ? touchAngle > params.touchAngle : 90 - touchAngle > params.touchAngle;
                }
            }
            if (data.isScrolling) swiper.emit("touchMoveOpposite", e);
            if (typeof data.startMoving === "undefined") if (touches.currentX !== touches.startX || touches.currentY !== touches.startY) data.startMoving = true;
            if (data.isScrolling || swiper.zoom && swiper.params.zoom && swiper.params.zoom.enabled && data.evCache.length > 1) {
                data.isTouched = false;
                return;
            }
            if (!data.startMoving) return;
            swiper.allowClick = false;
            if (!params.cssMode && e.cancelable) e.preventDefault();
            if (params.touchMoveStopPropagation && !params.nested) e.stopPropagation();
            let diff = swiper.isHorizontal() ? diffX : diffY;
            let touchesDiff = swiper.isHorizontal() ? touches.currentX - touches.previousX : touches.currentY - touches.previousY;
            if (params.oneWayMovement) {
                diff = Math.abs(diff) * (rtl ? 1 : -1);
                touchesDiff = Math.abs(touchesDiff) * (rtl ? 1 : -1);
            }
            touches.diff = diff;
            diff *= params.touchRatio;
            if (rtl) {
                diff = -diff;
                touchesDiff = -touchesDiff;
            }
            const prevTouchesDirection = swiper.touchesDirection;
            swiper.swipeDirection = diff > 0 ? "prev" : "next";
            swiper.touchesDirection = touchesDiff > 0 ? "prev" : "next";
            const isLoop = swiper.params.loop && !params.cssMode;
            const allowLoopFix = swiper.swipeDirection === "next" && swiper.allowSlideNext || swiper.swipeDirection === "prev" && swiper.allowSlidePrev;
            if (!data.isMoved) {
                if (isLoop && allowLoopFix) swiper.loopFix({
                    direction: swiper.swipeDirection
                });
                data.startTranslate = swiper.getTranslate();
                swiper.setTransition(0);
                if (swiper.animating) {
                    const evt = new window.CustomEvent("transitionend", {
                        bubbles: true,
                        cancelable: true
                    });
                    swiper.wrapperEl.dispatchEvent(evt);
                }
                data.allowMomentumBounce = false;
                if (params.grabCursor && (swiper.allowSlideNext === true || swiper.allowSlidePrev === true)) swiper.setGrabCursor(true);
                swiper.emit("sliderFirstMove", e);
            }
            let loopFixed;
            if (data.isMoved && prevTouchesDirection !== swiper.touchesDirection && isLoop && allowLoopFix && Math.abs(diff) >= 1) {
                swiper.loopFix({
                    direction: swiper.swipeDirection,
                    setTranslate: true
                });
                loopFixed = true;
            }
            swiper.emit("sliderMove", e);
            data.isMoved = true;
            data.currentTranslate = diff + data.startTranslate;
            let disableParentSwiper = true;
            let resistanceRatio = params.resistanceRatio;
            if (params.touchReleaseOnEdges) resistanceRatio = 0;
            if (diff > 0) {
                if (isLoop && allowLoopFix && !loopFixed && data.currentTranslate > (params.centeredSlides ? swiper.minTranslate() - swiper.size / 2 : swiper.minTranslate())) swiper.loopFix({
                    direction: "prev",
                    setTranslate: true,
                    activeSlideIndex: 0
                });
                if (data.currentTranslate > swiper.minTranslate()) {
                    disableParentSwiper = false;
                    if (params.resistance) data.currentTranslate = swiper.minTranslate() - 1 + (-swiper.minTranslate() + data.startTranslate + diff) ** resistanceRatio;
                }
            } else if (diff < 0) {
                if (isLoop && allowLoopFix && !loopFixed && data.currentTranslate < (params.centeredSlides ? swiper.maxTranslate() + swiper.size / 2 : swiper.maxTranslate())) swiper.loopFix({
                    direction: "next",
                    setTranslate: true,
                    activeSlideIndex: swiper.slides.length - (params.slidesPerView === "auto" ? swiper.slidesPerViewDynamic() : Math.ceil(parseFloat(params.slidesPerView, 10)))
                });
                if (data.currentTranslate < swiper.maxTranslate()) {
                    disableParentSwiper = false;
                    if (params.resistance) data.currentTranslate = swiper.maxTranslate() + 1 - (swiper.maxTranslate() - data.startTranslate - diff) ** resistanceRatio;
                }
            }
            if (disableParentSwiper) e.preventedByNestedSwiper = true;
            if (!swiper.allowSlideNext && swiper.swipeDirection === "next" && data.currentTranslate < data.startTranslate) data.currentTranslate = data.startTranslate;
            if (!swiper.allowSlidePrev && swiper.swipeDirection === "prev" && data.currentTranslate > data.startTranslate) data.currentTranslate = data.startTranslate;
            if (!swiper.allowSlidePrev && !swiper.allowSlideNext) data.currentTranslate = data.startTranslate;
            if (params.threshold > 0) if (Math.abs(diff) > params.threshold || data.allowThresholdMove) {
                if (!data.allowThresholdMove) {
                    data.allowThresholdMove = true;
                    touches.startX = touches.currentX;
                    touches.startY = touches.currentY;
                    data.currentTranslate = data.startTranslate;
                    touches.diff = swiper.isHorizontal() ? touches.currentX - touches.startX : touches.currentY - touches.startY;
                    return;
                }
            } else {
                data.currentTranslate = data.startTranslate;
                return;
            }
            if (!params.followFinger || params.cssMode) return;
            if (params.freeMode && params.freeMode.enabled && swiper.freeMode || params.watchSlidesProgress) {
                swiper.updateActiveIndex();
                swiper.updateSlidesClasses();
            }
            if (params.freeMode && params.freeMode.enabled && swiper.freeMode) swiper.freeMode.onTouchMove();
            swiper.updateProgress(data.currentTranslate);
            swiper.setTranslate(data.currentTranslate);
        }
        function onTouchEnd(event) {
            const swiper = this;
            const data = swiper.touchEventsData;
            const pointerIndex = data.evCache.findIndex((cachedEv => cachedEv.pointerId === event.pointerId));
            if (pointerIndex >= 0) data.evCache.splice(pointerIndex, 1);
            if ([ "pointercancel", "pointerout", "pointerleave", "contextmenu" ].includes(event.type)) {
                const proceed = [ "pointercancel", "contextmenu" ].includes(event.type) && (swiper.browser.isSafari || swiper.browser.isWebView);
                if (!proceed) return;
            }
            const {params, touches, rtlTranslate: rtl, slidesGrid, enabled} = swiper;
            if (!enabled) return;
            if (!params.simulateTouch && event.pointerType === "mouse") return;
            let e = event;
            if (e.originalEvent) e = e.originalEvent;
            if (data.allowTouchCallbacks) swiper.emit("touchEnd", e);
            data.allowTouchCallbacks = false;
            if (!data.isTouched) {
                if (data.isMoved && params.grabCursor) swiper.setGrabCursor(false);
                data.isMoved = false;
                data.startMoving = false;
                return;
            }
            if (params.grabCursor && data.isMoved && data.isTouched && (swiper.allowSlideNext === true || swiper.allowSlidePrev === true)) swiper.setGrabCursor(false);
            const touchEndTime = utils_now();
            const timeDiff = touchEndTime - data.touchStartTime;
            if (swiper.allowClick) {
                const pathTree = e.path || e.composedPath && e.composedPath();
                swiper.updateClickedSlide(pathTree && pathTree[0] || e.target, pathTree);
                swiper.emit("tap click", e);
                if (timeDiff < 300 && touchEndTime - data.lastClickTime < 300) swiper.emit("doubleTap doubleClick", e);
            }
            data.lastClickTime = utils_now();
            utils_nextTick((() => {
                if (!swiper.destroyed) swiper.allowClick = true;
            }));
            if (!data.isTouched || !data.isMoved || !swiper.swipeDirection || touches.diff === 0 || data.currentTranslate === data.startTranslate) {
                data.isTouched = false;
                data.isMoved = false;
                data.startMoving = false;
                return;
            }
            data.isTouched = false;
            data.isMoved = false;
            data.startMoving = false;
            let currentPos;
            if (params.followFinger) currentPos = rtl ? swiper.translate : -swiper.translate; else currentPos = -data.currentTranslate;
            if (params.cssMode) return;
            if (params.freeMode && params.freeMode.enabled) {
                swiper.freeMode.onTouchEnd({
                    currentPos
                });
                return;
            }
            let stopIndex = 0;
            let groupSize = swiper.slidesSizesGrid[0];
            for (let i = 0; i < slidesGrid.length; i += i < params.slidesPerGroupSkip ? 1 : params.slidesPerGroup) {
                const increment = i < params.slidesPerGroupSkip - 1 ? 1 : params.slidesPerGroup;
                if (typeof slidesGrid[i + increment] !== "undefined") {
                    if (currentPos >= slidesGrid[i] && currentPos < slidesGrid[i + increment]) {
                        stopIndex = i;
                        groupSize = slidesGrid[i + increment] - slidesGrid[i];
                    }
                } else if (currentPos >= slidesGrid[i]) {
                    stopIndex = i;
                    groupSize = slidesGrid[slidesGrid.length - 1] - slidesGrid[slidesGrid.length - 2];
                }
            }
            let rewindFirstIndex = null;
            let rewindLastIndex = null;
            if (params.rewind) if (swiper.isBeginning) rewindLastIndex = params.virtual && params.virtual.enabled && swiper.virtual ? swiper.virtual.slides.length - 1 : swiper.slides.length - 1; else if (swiper.isEnd) rewindFirstIndex = 0;
            const ratio = (currentPos - slidesGrid[stopIndex]) / groupSize;
            const increment = stopIndex < params.slidesPerGroupSkip - 1 ? 1 : params.slidesPerGroup;
            if (timeDiff > params.longSwipesMs) {
                if (!params.longSwipes) {
                    swiper.slideTo(swiper.activeIndex);
                    return;
                }
                if (swiper.swipeDirection === "next") if (ratio >= params.longSwipesRatio) swiper.slideTo(params.rewind && swiper.isEnd ? rewindFirstIndex : stopIndex + increment); else swiper.slideTo(stopIndex);
                if (swiper.swipeDirection === "prev") if (ratio > 1 - params.longSwipesRatio) swiper.slideTo(stopIndex + increment); else if (rewindLastIndex !== null && ratio < 0 && Math.abs(ratio) > params.longSwipesRatio) swiper.slideTo(rewindLastIndex); else swiper.slideTo(stopIndex);
            } else {
                if (!params.shortSwipes) {
                    swiper.slideTo(swiper.activeIndex);
                    return;
                }
                const isNavButtonTarget = swiper.navigation && (e.target === swiper.navigation.nextEl || e.target === swiper.navigation.prevEl);
                if (!isNavButtonTarget) {
                    if (swiper.swipeDirection === "next") swiper.slideTo(rewindFirstIndex !== null ? rewindFirstIndex : stopIndex + increment);
                    if (swiper.swipeDirection === "prev") swiper.slideTo(rewindLastIndex !== null ? rewindLastIndex : stopIndex);
                } else if (e.target === swiper.navigation.nextEl) swiper.slideTo(stopIndex + increment); else swiper.slideTo(stopIndex);
            }
        }
        function onResize() {
            const swiper = this;
            const {params, el} = swiper;
            if (el && el.offsetWidth === 0) return;
            if (params.breakpoints) swiper.setBreakpoint();
            const {allowSlideNext, allowSlidePrev, snapGrid} = swiper;
            const isVirtual = swiper.virtual && swiper.params.virtual.enabled;
            swiper.allowSlideNext = true;
            swiper.allowSlidePrev = true;
            swiper.updateSize();
            swiper.updateSlides();
            swiper.updateSlidesClasses();
            const isVirtualLoop = isVirtual && params.loop;
            if ((params.slidesPerView === "auto" || params.slidesPerView > 1) && swiper.isEnd && !swiper.isBeginning && !swiper.params.centeredSlides && !isVirtualLoop) swiper.slideTo(swiper.slides.length - 1, 0, false, true); else if (swiper.params.loop && !isVirtual) swiper.slideToLoop(swiper.realIndex, 0, false, true); else swiper.slideTo(swiper.activeIndex, 0, false, true);
            if (swiper.autoplay && swiper.autoplay.running && swiper.autoplay.paused) {
                clearTimeout(swiper.autoplay.resizeTimeout);
                swiper.autoplay.resizeTimeout = setTimeout((() => {
                    if (swiper.autoplay && swiper.autoplay.running && swiper.autoplay.paused) swiper.autoplay.resume();
                }), 500);
            }
            swiper.allowSlidePrev = allowSlidePrev;
            swiper.allowSlideNext = allowSlideNext;
            if (swiper.params.watchOverflow && snapGrid !== swiper.snapGrid) swiper.checkOverflow();
        }
        function onClick(e) {
            const swiper = this;
            if (!swiper.enabled) return;
            if (!swiper.allowClick) {
                if (swiper.params.preventClicks) e.preventDefault();
                if (swiper.params.preventClicksPropagation && swiper.animating) {
                    e.stopPropagation();
                    e.stopImmediatePropagation();
                }
            }
        }
        function onScroll() {
            const swiper = this;
            const {wrapperEl, rtlTranslate, enabled} = swiper;
            if (!enabled) return;
            swiper.previousTranslate = swiper.translate;
            if (swiper.isHorizontal()) swiper.translate = -wrapperEl.scrollLeft; else swiper.translate = -wrapperEl.scrollTop;
            if (swiper.translate === 0) swiper.translate = 0;
            swiper.updateActiveIndex();
            swiper.updateSlidesClasses();
            let newProgress;
            const translatesDiff = swiper.maxTranslate() - swiper.minTranslate();
            if (translatesDiff === 0) newProgress = 0; else newProgress = (swiper.translate - swiper.minTranslate()) / translatesDiff;
            if (newProgress !== swiper.progress) swiper.updateProgress(rtlTranslate ? -swiper.translate : swiper.translate);
            swiper.emit("setTranslate", swiper.translate, false);
        }
        function onLoad(e) {
            const swiper = this;
            processLazyPreloader(swiper, e.target);
            if (swiper.params.cssMode || swiper.params.slidesPerView !== "auto" && !swiper.params.autoHeight) return;
            swiper.update();
        }
        let dummyEventAttached = false;
        function dummyEventListener() {}
        const events = (swiper, method) => {
            const document = ssr_window_esm_getDocument();
            const {params, el, wrapperEl, device} = swiper;
            const capture = !!params.nested;
            const domMethod = method === "on" ? "addEventListener" : "removeEventListener";
            const swiperMethod = method;
            el[domMethod]("pointerdown", swiper.onTouchStart, {
                passive: false
            });
            document[domMethod]("pointermove", swiper.onTouchMove, {
                passive: false,
                capture
            });
            document[domMethod]("pointerup", swiper.onTouchEnd, {
                passive: true
            });
            document[domMethod]("pointercancel", swiper.onTouchEnd, {
                passive: true
            });
            document[domMethod]("pointerout", swiper.onTouchEnd, {
                passive: true
            });
            document[domMethod]("pointerleave", swiper.onTouchEnd, {
                passive: true
            });
            document[domMethod]("contextmenu", swiper.onTouchEnd, {
                passive: true
            });
            if (params.preventClicks || params.preventClicksPropagation) el[domMethod]("click", swiper.onClick, true);
            if (params.cssMode) wrapperEl[domMethod]("scroll", swiper.onScroll);
            if (params.updateOnWindowResize) swiper[swiperMethod](device.ios || device.android ? "resize orientationchange observerUpdate" : "resize observerUpdate", onResize, true); else swiper[swiperMethod]("observerUpdate", onResize, true);
            el[domMethod]("load", swiper.onLoad, {
                capture: true
            });
        };
        function attachEvents() {
            const swiper = this;
            const document = ssr_window_esm_getDocument();
            const {params} = swiper;
            swiper.onTouchStart = onTouchStart.bind(swiper);
            swiper.onTouchMove = onTouchMove.bind(swiper);
            swiper.onTouchEnd = onTouchEnd.bind(swiper);
            if (params.cssMode) swiper.onScroll = onScroll.bind(swiper);
            swiper.onClick = onClick.bind(swiper);
            swiper.onLoad = onLoad.bind(swiper);
            if (!dummyEventAttached) {
                document.addEventListener("touchstart", dummyEventListener);
                dummyEventAttached = true;
            }
            events(swiper, "on");
        }
        function detachEvents() {
            const swiper = this;
            events(swiper, "off");
        }
        var events$1 = {
            attachEvents,
            detachEvents
        };
        const isGridEnabled = (swiper, params) => swiper.grid && params.grid && params.grid.rows > 1;
        function setBreakpoint() {
            const swiper = this;
            const {realIndex, initialized, params, el} = swiper;
            const breakpoints = params.breakpoints;
            if (!breakpoints || breakpoints && Object.keys(breakpoints).length === 0) return;
            const breakpoint = swiper.getBreakpoint(breakpoints, swiper.params.breakpointsBase, swiper.el);
            if (!breakpoint || swiper.currentBreakpoint === breakpoint) return;
            const breakpointOnlyParams = breakpoint in breakpoints ? breakpoints[breakpoint] : void 0;
            const breakpointParams = breakpointOnlyParams || swiper.originalParams;
            const wasMultiRow = isGridEnabled(swiper, params);
            const isMultiRow = isGridEnabled(swiper, breakpointParams);
            const wasEnabled = params.enabled;
            if (wasMultiRow && !isMultiRow) {
                el.classList.remove(`${params.containerModifierClass}grid`, `${params.containerModifierClass}grid-column`);
                swiper.emitContainerClasses();
            } else if (!wasMultiRow && isMultiRow) {
                el.classList.add(`${params.containerModifierClass}grid`);
                if (breakpointParams.grid.fill && breakpointParams.grid.fill === "column" || !breakpointParams.grid.fill && params.grid.fill === "column") el.classList.add(`${params.containerModifierClass}grid-column`);
                swiper.emitContainerClasses();
            }
            [ "navigation", "pagination", "scrollbar" ].forEach((prop => {
                if (typeof breakpointParams[prop] === "undefined") return;
                const wasModuleEnabled = params[prop] && params[prop].enabled;
                const isModuleEnabled = breakpointParams[prop] && breakpointParams[prop].enabled;
                if (wasModuleEnabled && !isModuleEnabled) swiper[prop].disable();
                if (!wasModuleEnabled && isModuleEnabled) swiper[prop].enable();
            }));
            const directionChanged = breakpointParams.direction && breakpointParams.direction !== params.direction;
            const needsReLoop = params.loop && (breakpointParams.slidesPerView !== params.slidesPerView || directionChanged);
            const wasLoop = params.loop;
            if (directionChanged && initialized) swiper.changeDirection();
            utils_extend(swiper.params, breakpointParams);
            const isEnabled = swiper.params.enabled;
            const hasLoop = swiper.params.loop;
            Object.assign(swiper, {
                allowTouchMove: swiper.params.allowTouchMove,
                allowSlideNext: swiper.params.allowSlideNext,
                allowSlidePrev: swiper.params.allowSlidePrev
            });
            if (wasEnabled && !isEnabled) swiper.disable(); else if (!wasEnabled && isEnabled) swiper.enable();
            swiper.currentBreakpoint = breakpoint;
            swiper.emit("_beforeBreakpoint", breakpointParams);
            if (initialized) if (needsReLoop) {
                swiper.loopDestroy();
                swiper.loopCreate(realIndex);
                swiper.updateSlides();
            } else if (!wasLoop && hasLoop) {
                swiper.loopCreate(realIndex);
                swiper.updateSlides();
            } else if (wasLoop && !hasLoop) swiper.loopDestroy();
            swiper.emit("breakpoint", breakpointParams);
        }
        function getBreakpoint(breakpoints, base, containerEl) {
            if (base === void 0) base = "window";
            if (!breakpoints || base === "container" && !containerEl) return;
            let breakpoint = false;
            const window = ssr_window_esm_getWindow();
            const currentHeight = base === "window" ? window.innerHeight : containerEl.clientHeight;
            const points = Object.keys(breakpoints).map((point => {
                if (typeof point === "string" && point.indexOf("@") === 0) {
                    const minRatio = parseFloat(point.substr(1));
                    const value = currentHeight * minRatio;
                    return {
                        value,
                        point
                    };
                }
                return {
                    value: point,
                    point
                };
            }));
            points.sort(((a, b) => parseInt(a.value, 10) - parseInt(b.value, 10)));
            for (let i = 0; i < points.length; i += 1) {
                const {point, value} = points[i];
                if (base === "window") {
                    if (window.matchMedia(`(min-width: ${value}px)`).matches) breakpoint = point;
                } else if (value <= containerEl.clientWidth) breakpoint = point;
            }
            return breakpoint || "max";
        }
        var breakpoints = {
            setBreakpoint,
            getBreakpoint
        };
        function prepareClasses(entries, prefix) {
            const resultClasses = [];
            entries.forEach((item => {
                if (typeof item === "object") Object.keys(item).forEach((classNames => {
                    if (item[classNames]) resultClasses.push(prefix + classNames);
                })); else if (typeof item === "string") resultClasses.push(prefix + item);
            }));
            return resultClasses;
        }
        function addClasses() {
            const swiper = this;
            const {classNames, params, rtl, el, device} = swiper;
            const suffixes = prepareClasses([ "initialized", params.direction, {
                "free-mode": swiper.params.freeMode && params.freeMode.enabled
            }, {
                autoheight: params.autoHeight
            }, {
                rtl
            }, {
                grid: params.grid && params.grid.rows > 1
            }, {
                "grid-column": params.grid && params.grid.rows > 1 && params.grid.fill === "column"
            }, {
                android: device.android
            }, {
                ios: device.ios
            }, {
                "css-mode": params.cssMode
            }, {
                centered: params.cssMode && params.centeredSlides
            }, {
                "watch-progress": params.watchSlidesProgress
            } ], params.containerModifierClass);
            classNames.push(...suffixes);
            el.classList.add(...classNames);
            swiper.emitContainerClasses();
        }
        function swiper_core_removeClasses() {
            const swiper = this;
            const {el, classNames} = swiper;
            el.classList.remove(...classNames);
            swiper.emitContainerClasses();
        }
        var classes = {
            addClasses,
            removeClasses: swiper_core_removeClasses
        };
        function checkOverflow() {
            const swiper = this;
            const {isLocked: wasLocked, params} = swiper;
            const {slidesOffsetBefore} = params;
            if (slidesOffsetBefore) {
                const lastSlideIndex = swiper.slides.length - 1;
                const lastSlideRightEdge = swiper.slidesGrid[lastSlideIndex] + swiper.slidesSizesGrid[lastSlideIndex] + slidesOffsetBefore * 2;
                swiper.isLocked = swiper.size > lastSlideRightEdge;
            } else swiper.isLocked = swiper.snapGrid.length === 1;
            if (params.allowSlideNext === true) swiper.allowSlideNext = !swiper.isLocked;
            if (params.allowSlidePrev === true) swiper.allowSlidePrev = !swiper.isLocked;
            if (wasLocked && wasLocked !== swiper.isLocked) swiper.isEnd = false;
            if (wasLocked !== swiper.isLocked) swiper.emit(swiper.isLocked ? "lock" : "unlock");
        }
        var checkOverflow$1 = {
            checkOverflow
        };
        var defaults = {
            init: true,
            direction: "horizontal",
            oneWayMovement: false,
            touchEventsTarget: "wrapper",
            initialSlide: 0,
            speed: 300,
            cssMode: false,
            updateOnWindowResize: true,
            resizeObserver: true,
            nested: false,
            createElements: false,
            enabled: true,
            focusableElements: "input, select, option, textarea, button, video, label",
            width: null,
            height: null,
            preventInteractionOnTransition: false,
            userAgent: null,
            url: null,
            edgeSwipeDetection: false,
            edgeSwipeThreshold: 20,
            autoHeight: false,
            setWrapperSize: false,
            virtualTranslate: false,
            effect: "slide",
            breakpoints: void 0,
            breakpointsBase: "window",
            spaceBetween: 0,
            slidesPerView: 1,
            slidesPerGroup: 1,
            slidesPerGroupSkip: 0,
            slidesPerGroupAuto: false,
            centeredSlides: false,
            centeredSlidesBounds: false,
            slidesOffsetBefore: 0,
            slidesOffsetAfter: 0,
            normalizeSlideIndex: true,
            centerInsufficientSlides: false,
            watchOverflow: true,
            roundLengths: false,
            touchRatio: 1,
            touchAngle: 45,
            simulateTouch: true,
            shortSwipes: true,
            longSwipes: true,
            longSwipesRatio: .5,
            longSwipesMs: 300,
            followFinger: true,
            allowTouchMove: true,
            threshold: 5,
            touchMoveStopPropagation: false,
            touchStartPreventDefault: true,
            touchStartForcePreventDefault: false,
            touchReleaseOnEdges: false,
            uniqueNavElements: true,
            resistance: true,
            resistanceRatio: .85,
            watchSlidesProgress: false,
            grabCursor: false,
            preventClicks: true,
            preventClicksPropagation: true,
            slideToClickedSlide: false,
            loop: false,
            loopedSlides: null,
            loopPreventsSliding: true,
            rewind: false,
            allowSlidePrev: true,
            allowSlideNext: true,
            swipeHandler: null,
            noSwiping: true,
            noSwipingClass: "swiper-no-swiping",
            noSwipingSelector: null,
            passiveListeners: true,
            maxBackfaceHiddenSlides: 10,
            containerModifierClass: "swiper-",
            slideClass: "swiper-slide",
            slideActiveClass: "swiper-slide-active",
            slideVisibleClass: "swiper-slide-visible",
            slideNextClass: "swiper-slide-next",
            slidePrevClass: "swiper-slide-prev",
            wrapperClass: "swiper-wrapper",
            lazyPreloaderClass: "swiper-lazy-preloader",
            lazyPreloadPrevNext: 0,
            runCallbacksOnInit: true,
            _emitClasses: false
        };
        function moduleExtendParams(params, allModulesParams) {
            return function extendParams(obj) {
                if (obj === void 0) obj = {};
                const moduleParamName = Object.keys(obj)[0];
                const moduleParams = obj[moduleParamName];
                if (typeof moduleParams !== "object" || moduleParams === null) {
                    utils_extend(allModulesParams, obj);
                    return;
                }
                if (params[moduleParamName] === true) params[moduleParamName] = {
                    enabled: true
                };
                if (moduleParamName === "navigation" && params[moduleParamName] && params[moduleParamName].enabled && !params[moduleParamName].prevEl && !params[moduleParamName].nextEl) params[moduleParamName].auto = true;
                if ([ "pagination", "scrollbar" ].indexOf(moduleParamName) >= 0 && params[moduleParamName] && params[moduleParamName].enabled && !params[moduleParamName].el) params[moduleParamName].auto = true;
                if (!(moduleParamName in params && "enabled" in moduleParams)) {
                    utils_extend(allModulesParams, obj);
                    return;
                }
                if (typeof params[moduleParamName] === "object" && !("enabled" in params[moduleParamName])) params[moduleParamName].enabled = true;
                if (!params[moduleParamName]) params[moduleParamName] = {
                    enabled: false
                };
                utils_extend(allModulesParams, obj);
            };
        }
        const prototypes = {
            eventsEmitter,
            update,
            translate,
            transition,
            slide,
            loop,
            grabCursor,
            events: events$1,
            breakpoints,
            checkOverflow: checkOverflow$1,
            classes
        };
        const extendedDefaults = {};
        class Swiper {
            constructor() {
                let el;
                let params;
                for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) args[_key] = arguments[_key];
                if (args.length === 1 && args[0].constructor && Object.prototype.toString.call(args[0]).slice(8, -1) === "Object") params = args[0]; else [el, params] = args;
                if (!params) params = {};
                params = utils_extend({}, params);
                if (el && !params.el) params.el = el;
                const document = ssr_window_esm_getDocument();
                if (params.el && typeof params.el === "string" && document.querySelectorAll(params.el).length > 1) {
                    const swipers = [];
                    document.querySelectorAll(params.el).forEach((containerEl => {
                        const newParams = utils_extend({}, params, {
                            el: containerEl
                        });
                        swipers.push(new Swiper(newParams));
                    }));
                    return swipers;
                }
                const swiper = this;
                swiper.__swiper__ = true;
                swiper.support = getSupport();
                swiper.device = getDevice({
                    userAgent: params.userAgent
                });
                swiper.browser = getBrowser();
                swiper.eventsListeners = {};
                swiper.eventsAnyListeners = [];
                swiper.modules = [ ...swiper.__modules__ ];
                if (params.modules && Array.isArray(params.modules)) swiper.modules.push(...params.modules);
                const allModulesParams = {};
                swiper.modules.forEach((mod => {
                    mod({
                        params,
                        swiper,
                        extendParams: moduleExtendParams(params, allModulesParams),
                        on: swiper.on.bind(swiper),
                        once: swiper.once.bind(swiper),
                        off: swiper.off.bind(swiper),
                        emit: swiper.emit.bind(swiper)
                    });
                }));
                const swiperParams = utils_extend({}, defaults, allModulesParams);
                swiper.params = utils_extend({}, swiperParams, extendedDefaults, params);
                swiper.originalParams = utils_extend({}, swiper.params);
                swiper.passedParams = utils_extend({}, params);
                if (swiper.params && swiper.params.on) Object.keys(swiper.params.on).forEach((eventName => {
                    swiper.on(eventName, swiper.params.on[eventName]);
                }));
                if (swiper.params && swiper.params.onAny) swiper.onAny(swiper.params.onAny);
                Object.assign(swiper, {
                    enabled: swiper.params.enabled,
                    el,
                    classNames: [],
                    slides: [],
                    slidesGrid: [],
                    snapGrid: [],
                    slidesSizesGrid: [],
                    isHorizontal() {
                        return swiper.params.direction === "horizontal";
                    },
                    isVertical() {
                        return swiper.params.direction === "vertical";
                    },
                    activeIndex: 0,
                    realIndex: 0,
                    isBeginning: true,
                    isEnd: false,
                    translate: 0,
                    previousTranslate: 0,
                    progress: 0,
                    velocity: 0,
                    animating: false,
                    cssOverflowAdjustment() {
                        return Math.trunc(this.translate / 2 ** 23) * 2 ** 23;
                    },
                    allowSlideNext: swiper.params.allowSlideNext,
                    allowSlidePrev: swiper.params.allowSlidePrev,
                    touchEventsData: {
                        isTouched: void 0,
                        isMoved: void 0,
                        allowTouchCallbacks: void 0,
                        touchStartTime: void 0,
                        isScrolling: void 0,
                        currentTranslate: void 0,
                        startTranslate: void 0,
                        allowThresholdMove: void 0,
                        focusableElements: swiper.params.focusableElements,
                        lastClickTime: 0,
                        clickTimeout: void 0,
                        velocities: [],
                        allowMomentumBounce: void 0,
                        startMoving: void 0,
                        evCache: []
                    },
                    allowClick: true,
                    allowTouchMove: swiper.params.allowTouchMove,
                    touches: {
                        startX: 0,
                        startY: 0,
                        currentX: 0,
                        currentY: 0,
                        diff: 0
                    },
                    imagesToLoad: [],
                    imagesLoaded: 0
                });
                swiper.emit("_swiper");
                if (swiper.params.init) swiper.init();
                return swiper;
            }
            getSlideIndex(slideEl) {
                const {slidesEl, params} = this;
                const slides = utils_elementChildren(slidesEl, `.${params.slideClass}, swiper-slide`);
                const firstSlideIndex = utils_elementIndex(slides[0]);
                return utils_elementIndex(slideEl) - firstSlideIndex;
            }
            getSlideIndexByData(index) {
                return this.getSlideIndex(this.slides.filter((slideEl => slideEl.getAttribute("data-swiper-slide-index") * 1 === index))[0]);
            }
            recalcSlides() {
                const swiper = this;
                const {slidesEl, params} = swiper;
                swiper.slides = utils_elementChildren(slidesEl, `.${params.slideClass}, swiper-slide`);
            }
            enable() {
                const swiper = this;
                if (swiper.enabled) return;
                swiper.enabled = true;
                if (swiper.params.grabCursor) swiper.setGrabCursor();
                swiper.emit("enable");
            }
            disable() {
                const swiper = this;
                if (!swiper.enabled) return;
                swiper.enabled = false;
                if (swiper.params.grabCursor) swiper.unsetGrabCursor();
                swiper.emit("disable");
            }
            setProgress(progress, speed) {
                const swiper = this;
                progress = Math.min(Math.max(progress, 0), 1);
                const min = swiper.minTranslate();
                const max = swiper.maxTranslate();
                const current = (max - min) * progress + min;
                swiper.translateTo(current, typeof speed === "undefined" ? 0 : speed);
                swiper.updateActiveIndex();
                swiper.updateSlidesClasses();
            }
            emitContainerClasses() {
                const swiper = this;
                if (!swiper.params._emitClasses || !swiper.el) return;
                const cls = swiper.el.className.split(" ").filter((className => className.indexOf("swiper") === 0 || className.indexOf(swiper.params.containerModifierClass) === 0));
                swiper.emit("_containerClasses", cls.join(" "));
            }
            getSlideClasses(slideEl) {
                const swiper = this;
                if (swiper.destroyed) return "";
                return slideEl.className.split(" ").filter((className => className.indexOf("swiper-slide") === 0 || className.indexOf(swiper.params.slideClass) === 0)).join(" ");
            }
            emitSlidesClasses() {
                const swiper = this;
                if (!swiper.params._emitClasses || !swiper.el) return;
                const updates = [];
                swiper.slides.forEach((slideEl => {
                    const classNames = swiper.getSlideClasses(slideEl);
                    updates.push({
                        slideEl,
                        classNames
                    });
                    swiper.emit("_slideClass", slideEl, classNames);
                }));
                swiper.emit("_slideClasses", updates);
            }
            slidesPerViewDynamic(view, exact) {
                if (view === void 0) view = "current";
                if (exact === void 0) exact = false;
                const swiper = this;
                const {params, slides, slidesGrid, slidesSizesGrid, size: swiperSize, activeIndex} = swiper;
                let spv = 1;
                if (typeof params.slidesPerView === "number") return params.slidesPerView;
                if (params.centeredSlides) {
                    let slideSize = slides[activeIndex] ? slides[activeIndex].swiperSlideSize : 0;
                    let breakLoop;
                    for (let i = activeIndex + 1; i < slides.length; i += 1) if (slides[i] && !breakLoop) {
                        slideSize += slides[i].swiperSlideSize;
                        spv += 1;
                        if (slideSize > swiperSize) breakLoop = true;
                    }
                    for (let i = activeIndex - 1; i >= 0; i -= 1) if (slides[i] && !breakLoop) {
                        slideSize += slides[i].swiperSlideSize;
                        spv += 1;
                        if (slideSize > swiperSize) breakLoop = true;
                    }
                } else if (view === "current") for (let i = activeIndex + 1; i < slides.length; i += 1) {
                    const slideInView = exact ? slidesGrid[i] + slidesSizesGrid[i] - slidesGrid[activeIndex] < swiperSize : slidesGrid[i] - slidesGrid[activeIndex] < swiperSize;
                    if (slideInView) spv += 1;
                } else for (let i = activeIndex - 1; i >= 0; i -= 1) {
                    const slideInView = slidesGrid[activeIndex] - slidesGrid[i] < swiperSize;
                    if (slideInView) spv += 1;
                }
                return spv;
            }
            update() {
                const swiper = this;
                if (!swiper || swiper.destroyed) return;
                const {snapGrid, params} = swiper;
                if (params.breakpoints) swiper.setBreakpoint();
                [ ...swiper.el.querySelectorAll('[loading="lazy"]') ].forEach((imageEl => {
                    if (imageEl.complete) processLazyPreloader(swiper, imageEl);
                }));
                swiper.updateSize();
                swiper.updateSlides();
                swiper.updateProgress();
                swiper.updateSlidesClasses();
                function setTranslate() {
                    const translateValue = swiper.rtlTranslate ? swiper.translate * -1 : swiper.translate;
                    const newTranslate = Math.min(Math.max(translateValue, swiper.maxTranslate()), swiper.minTranslate());
                    swiper.setTranslate(newTranslate);
                    swiper.updateActiveIndex();
                    swiper.updateSlidesClasses();
                }
                let translated;
                if (params.freeMode && params.freeMode.enabled && !params.cssMode) {
                    setTranslate();
                    if (params.autoHeight) swiper.updateAutoHeight();
                } else {
                    if ((params.slidesPerView === "auto" || params.slidesPerView > 1) && swiper.isEnd && !params.centeredSlides) {
                        const slides = swiper.virtual && params.virtual.enabled ? swiper.virtual.slides : swiper.slides;
                        translated = swiper.slideTo(slides.length - 1, 0, false, true);
                    } else translated = swiper.slideTo(swiper.activeIndex, 0, false, true);
                    if (!translated) setTranslate();
                }
                if (params.watchOverflow && snapGrid !== swiper.snapGrid) swiper.checkOverflow();
                swiper.emit("update");
            }
            changeDirection(newDirection, needUpdate) {
                if (needUpdate === void 0) needUpdate = true;
                const swiper = this;
                const currentDirection = swiper.params.direction;
                if (!newDirection) newDirection = currentDirection === "horizontal" ? "vertical" : "horizontal";
                if (newDirection === currentDirection || newDirection !== "horizontal" && newDirection !== "vertical") return swiper;
                swiper.el.classList.remove(`${swiper.params.containerModifierClass}${currentDirection}`);
                swiper.el.classList.add(`${swiper.params.containerModifierClass}${newDirection}`);
                swiper.emitContainerClasses();
                swiper.params.direction = newDirection;
                swiper.slides.forEach((slideEl => {
                    if (newDirection === "vertical") slideEl.style.width = ""; else slideEl.style.height = "";
                }));
                swiper.emit("changeDirection");
                if (needUpdate) swiper.update();
                return swiper;
            }
            changeLanguageDirection(direction) {
                const swiper = this;
                if (swiper.rtl && direction === "rtl" || !swiper.rtl && direction === "ltr") return;
                swiper.rtl = direction === "rtl";
                swiper.rtlTranslate = swiper.params.direction === "horizontal" && swiper.rtl;
                if (swiper.rtl) {
                    swiper.el.classList.add(`${swiper.params.containerModifierClass}rtl`);
                    swiper.el.dir = "rtl";
                } else {
                    swiper.el.classList.remove(`${swiper.params.containerModifierClass}rtl`);
                    swiper.el.dir = "ltr";
                }
                swiper.update();
            }
            mount(element) {
                const swiper = this;
                if (swiper.mounted) return true;
                let el = element || swiper.params.el;
                if (typeof el === "string") el = document.querySelector(el);
                if (!el) return false;
                el.swiper = swiper;
                if (el.parentNode && el.parentNode.host && el.parentNode.host.nodeName === "SWIPER-CONTAINER") swiper.isElement = true;
                const getWrapperSelector = () => `.${(swiper.params.wrapperClass || "").trim().split(" ").join(".")}`;
                const getWrapper = () => {
                    if (el && el.shadowRoot && el.shadowRoot.querySelector) {
                        const res = el.shadowRoot.querySelector(getWrapperSelector());
                        return res;
                    }
                    return utils_elementChildren(el, getWrapperSelector())[0];
                };
                let wrapperEl = getWrapper();
                if (!wrapperEl && swiper.params.createElements) {
                    wrapperEl = utils_createElement("div", swiper.params.wrapperClass);
                    el.append(wrapperEl);
                    utils_elementChildren(el, `.${swiper.params.slideClass}`).forEach((slideEl => {
                        wrapperEl.append(slideEl);
                    }));
                }
                Object.assign(swiper, {
                    el,
                    wrapperEl,
                    slidesEl: swiper.isElement && !el.parentNode.host.slideSlots ? el.parentNode.host : wrapperEl,
                    hostEl: swiper.isElement ? el.parentNode.host : el,
                    mounted: true,
                    rtl: el.dir.toLowerCase() === "rtl" || elementStyle(el, "direction") === "rtl",
                    rtlTranslate: swiper.params.direction === "horizontal" && (el.dir.toLowerCase() === "rtl" || elementStyle(el, "direction") === "rtl"),
                    wrongRTL: elementStyle(wrapperEl, "display") === "-webkit-box"
                });
                return true;
            }
            init(el) {
                const swiper = this;
                if (swiper.initialized) return swiper;
                const mounted = swiper.mount(el);
                if (mounted === false) return swiper;
                swiper.emit("beforeInit");
                if (swiper.params.breakpoints) swiper.setBreakpoint();
                swiper.addClasses();
                swiper.updateSize();
                swiper.updateSlides();
                if (swiper.params.watchOverflow) swiper.checkOverflow();
                if (swiper.params.grabCursor && swiper.enabled) swiper.setGrabCursor();
                if (swiper.params.loop && swiper.virtual && swiper.params.virtual.enabled) swiper.slideTo(swiper.params.initialSlide + swiper.virtual.slidesBefore, 0, swiper.params.runCallbacksOnInit, false, true); else swiper.slideTo(swiper.params.initialSlide, 0, swiper.params.runCallbacksOnInit, false, true);
                if (swiper.params.loop) swiper.loopCreate();
                swiper.attachEvents();
                const lazyElements = [ ...swiper.el.querySelectorAll('[loading="lazy"]') ];
                if (swiper.isElement) lazyElements.push(...swiper.hostEl.querySelectorAll('[loading="lazy"]'));
                lazyElements.forEach((imageEl => {
                    if (imageEl.complete) processLazyPreloader(swiper, imageEl); else imageEl.addEventListener("load", (e => {
                        processLazyPreloader(swiper, e.target);
                    }));
                }));
                preload(swiper);
                swiper.initialized = true;
                preload(swiper);
                swiper.emit("init");
                swiper.emit("afterInit");
                return swiper;
            }
            destroy(deleteInstance, cleanStyles) {
                if (deleteInstance === void 0) deleteInstance = true;
                if (cleanStyles === void 0) cleanStyles = true;
                const swiper = this;
                const {params, el, wrapperEl, slides} = swiper;
                if (typeof swiper.params === "undefined" || swiper.destroyed) return null;
                swiper.emit("beforeDestroy");
                swiper.initialized = false;
                swiper.detachEvents();
                if (params.loop) swiper.loopDestroy();
                if (cleanStyles) {
                    swiper.removeClasses();
                    el.removeAttribute("style");
                    wrapperEl.removeAttribute("style");
                    if (slides && slides.length) slides.forEach((slideEl => {
                        slideEl.classList.remove(params.slideVisibleClass, params.slideActiveClass, params.slideNextClass, params.slidePrevClass);
                        slideEl.removeAttribute("style");
                        slideEl.removeAttribute("data-swiper-slide-index");
                    }));
                }
                swiper.emit("destroy");
                Object.keys(swiper.eventsListeners).forEach((eventName => {
                    swiper.off(eventName);
                }));
                if (deleteInstance !== false) {
                    swiper.el.swiper = null;
                    deleteProps(swiper);
                }
                swiper.destroyed = true;
                return null;
            }
            static extendDefaults(newDefaults) {
                utils_extend(extendedDefaults, newDefaults);
            }
            static get extendedDefaults() {
                return extendedDefaults;
            }
            static get defaults() {
                return defaults;
            }
            static installModule(mod) {
                if (!Swiper.prototype.__modules__) Swiper.prototype.__modules__ = [];
                const modules = Swiper.prototype.__modules__;
                if (typeof mod === "function" && modules.indexOf(mod) < 0) modules.push(mod);
            }
            static use(module) {
                if (Array.isArray(module)) {
                    module.forEach((m => Swiper.installModule(m)));
                    return Swiper;
                }
                Swiper.installModule(module);
                return Swiper;
            }
        }
        Object.keys(prototypes).forEach((prototypeGroup => {
            Object.keys(prototypes[prototypeGroup]).forEach((protoMethod => {
                Swiper.prototype[protoMethod] = prototypes[prototypeGroup][protoMethod];
            }));
        }));
        Swiper.use([ Resize, Observer ]);
        function create_element_if_not_defined_createElementIfNotDefined(swiper, originalParams, params, checkProps) {
            if (swiper.params.createElements) Object.keys(checkProps).forEach((key => {
                if (!params[key] && params.auto === true) {
                    let element = utils_elementChildren(swiper.el, `.${checkProps[key]}`)[0];
                    if (!element) {
                        element = utils_createElement("div", checkProps[key]);
                        element.className = checkProps[key];
                        swiper.el.append(element);
                    }
                    params[key] = element;
                    originalParams[key] = element;
                }
            }));
            return params;
        }
        function Navigation(_ref) {
            let {swiper, extendParams, on, emit} = _ref;
            extendParams({
                navigation: {
                    nextEl: null,
                    prevEl: null,
                    hideOnClick: false,
                    disabledClass: "swiper-button-disabled",
                    hiddenClass: "swiper-button-hidden",
                    lockClass: "swiper-button-lock",
                    navigationDisabledClass: "swiper-navigation-disabled"
                }
            });
            swiper.navigation = {
                nextEl: null,
                prevEl: null
            };
            const makeElementsArray = el => (Array.isArray(el) ? el : [ el ]).filter((e => !!e));
            function getEl(el) {
                let res;
                if (el && typeof el === "string" && swiper.isElement) {
                    res = swiper.el.querySelector(el);
                    if (res) return res;
                }
                if (el) {
                    if (typeof el === "string") res = [ ...document.querySelectorAll(el) ];
                    if (swiper.params.uniqueNavElements && typeof el === "string" && res.length > 1 && swiper.el.querySelectorAll(el).length === 1) res = swiper.el.querySelector(el);
                }
                if (el && !res) return el;
                return res;
            }
            function toggleEl(el, disabled) {
                const params = swiper.params.navigation;
                el = makeElementsArray(el);
                el.forEach((subEl => {
                    if (subEl) {
                        subEl.classList[disabled ? "add" : "remove"](...params.disabledClass.split(" "));
                        if (subEl.tagName === "BUTTON") subEl.disabled = disabled;
                        if (swiper.params.watchOverflow && swiper.enabled) subEl.classList[swiper.isLocked ? "add" : "remove"](params.lockClass);
                    }
                }));
            }
            function update() {
                const {nextEl, prevEl} = swiper.navigation;
                if (swiper.params.loop) {
                    toggleEl(prevEl, false);
                    toggleEl(nextEl, false);
                    return;
                }
                toggleEl(prevEl, swiper.isBeginning && !swiper.params.rewind);
                toggleEl(nextEl, swiper.isEnd && !swiper.params.rewind);
            }
            function onPrevClick(e) {
                e.preventDefault();
                if (swiper.isBeginning && !swiper.params.loop && !swiper.params.rewind) return;
                swiper.slidePrev();
                emit("navigationPrev");
            }
            function onNextClick(e) {
                e.preventDefault();
                if (swiper.isEnd && !swiper.params.loop && !swiper.params.rewind) return;
                swiper.slideNext();
                emit("navigationNext");
            }
            function init() {
                const params = swiper.params.navigation;
                swiper.params.navigation = create_element_if_not_defined_createElementIfNotDefined(swiper, swiper.originalParams.navigation, swiper.params.navigation, {
                    nextEl: "swiper-button-next",
                    prevEl: "swiper-button-prev"
                });
                if (!(params.nextEl || params.prevEl)) return;
                let nextEl = getEl(params.nextEl);
                let prevEl = getEl(params.prevEl);
                Object.assign(swiper.navigation, {
                    nextEl,
                    prevEl
                });
                nextEl = makeElementsArray(nextEl);
                prevEl = makeElementsArray(prevEl);
                const initButton = (el, dir) => {
                    if (el) el.addEventListener("click", dir === "next" ? onNextClick : onPrevClick);
                    if (!swiper.enabled && el) el.classList.add(...params.lockClass.split(" "));
                };
                nextEl.forEach((el => initButton(el, "next")));
                prevEl.forEach((el => initButton(el, "prev")));
            }
            function destroy() {
                let {nextEl, prevEl} = swiper.navigation;
                nextEl = makeElementsArray(nextEl);
                prevEl = makeElementsArray(prevEl);
                const destroyButton = (el, dir) => {
                    el.removeEventListener("click", dir === "next" ? onNextClick : onPrevClick);
                    el.classList.remove(...swiper.params.navigation.disabledClass.split(" "));
                };
                nextEl.forEach((el => destroyButton(el, "next")));
                prevEl.forEach((el => destroyButton(el, "prev")));
            }
            on("init", (() => {
                if (swiper.params.navigation.enabled === false) disable(); else {
                    init();
                    update();
                }
            }));
            on("toEdge fromEdge lock unlock", (() => {
                update();
            }));
            on("destroy", (() => {
                destroy();
            }));
            on("enable disable", (() => {
                let {nextEl, prevEl} = swiper.navigation;
                nextEl = makeElementsArray(nextEl);
                prevEl = makeElementsArray(prevEl);
                if (swiper.enabled) {
                    update();
                    return;
                }
                [ ...nextEl, ...prevEl ].filter((el => !!el)).forEach((el => el.classList.add(swiper.params.navigation.lockClass)));
            }));
            on("click", ((_s, e) => {
                let {nextEl, prevEl} = swiper.navigation;
                nextEl = makeElementsArray(nextEl);
                prevEl = makeElementsArray(prevEl);
                const targetEl = e.target;
                if (swiper.params.navigation.hideOnClick && !prevEl.includes(targetEl) && !nextEl.includes(targetEl)) {
                    if (swiper.pagination && swiper.params.pagination && swiper.params.pagination.clickable && (swiper.pagination.el === targetEl || swiper.pagination.el.contains(targetEl))) return;
                    let isHidden;
                    if (nextEl.length) isHidden = nextEl[0].classList.contains(swiper.params.navigation.hiddenClass); else if (prevEl.length) isHidden = prevEl[0].classList.contains(swiper.params.navigation.hiddenClass);
                    if (isHidden === true) emit("navigationShow"); else emit("navigationHide");
                    [ ...nextEl, ...prevEl ].filter((el => !!el)).forEach((el => el.classList.toggle(swiper.params.navigation.hiddenClass)));
                }
            }));
            const enable = () => {
                swiper.el.classList.remove(...swiper.params.navigation.navigationDisabledClass.split(" "));
                init();
                update();
            };
            const disable = () => {
                swiper.el.classList.add(...swiper.params.navigation.navigationDisabledClass.split(" "));
                destroy();
            };
            Object.assign(swiper.navigation, {
                enable,
                disable,
                update,
                init,
                destroy
            });
        }
        function initSliders() {
            if (document.querySelector(".slider-reviews")) new Swiper(".slider-reviews", {
                modules: [ Navigation ],
                speed: 800,
                loop: true,
                loopedSlides: 1,
                rewind: true,
                breakpoints: {
                    0: {
                        slidesPerView: 1,
                        spaceBetween: 10
                    },
                    530: {
                        slidesPerView: 2,
                        spaceBetween: 20
                    },
                    992: {
                        slidesPerView: 3,
                        spaceBetween: 20
                    }
                },
                navigation: {
                    prevEl: ".slider-reviews .slider-arrow__prev",
                    nextEl: ".slider-reviews .slider-arrow__next"
                }
            });
        }
        window.addEventListener("load", (function(e) {
            initSliders();
        }));
        let gotoBlock = (targetBlock, noHeader = false, speed = 500, offsetTop = 0) => {
            const targetBlockElement = document.querySelector(targetBlock);
            if (targetBlockElement) {
                let headerItem = "";
                let headerItemHeight = 0;
                if (noHeader) {
                    headerItem = "header.header";
                    const headerElement = document.querySelector(headerItem);
                    if (!headerElement.classList.contains("_header-scroll")) {
                        headerElement.style.cssText = `transition-duration: 0s;`;
                        headerElement.classList.add("_header-scroll");
                        headerItemHeight = headerElement.offsetHeight;
                        headerElement.classList.remove("_header-scroll");
                        setTimeout((() => {
                            headerElement.style.cssText = ``;
                        }), 0);
                    } else headerItemHeight = headerElement.offsetHeight;
                }
                let options = {
                    speedAsDuration: true,
                    speed,
                    header: headerItem,
                    offset: offsetTop,
                    easing: "easeOutQuad"
                };
                document.documentElement.classList.contains("menu-open") ? menuClose() : null;
                if (typeof SmoothScroll !== "undefined") (new SmoothScroll).animateScroll(targetBlockElement, "", options); else {
                    let targetBlockElementPosition = targetBlockElement.getBoundingClientRect().top + scrollY;
                    targetBlockElementPosition = headerItemHeight ? targetBlockElementPosition - headerItemHeight : targetBlockElementPosition;
                    targetBlockElementPosition = offsetTop ? targetBlockElementPosition - offsetTop : targetBlockElementPosition;
                    window.scrollTo({
                        top: targetBlockElementPosition,
                        behavior: "smooth"
                    });
                }
                FLS(`[gotoBlock]: Юхуу...їдемо до ${targetBlock}`);
            } else FLS(`[gotoBlock]: Йой... Такого блоку немає на сторінці: ${targetBlock}`);
        };
        let addWindowScrollEvent = false;
        function pageNavigation() {
            document.addEventListener("click", pageNavigationAction);
            document.addEventListener("watcherCallback", pageNavigationAction);
            function pageNavigationAction(e) {
                if (e.type === "click") {
                    const targetElement = e.target;
                    if (targetElement.closest("[data-goto]")) {
                        const gotoLink = targetElement.closest("[data-goto]");
                        const gotoLinkSelector = gotoLink.dataset.goto ? gotoLink.dataset.goto : "";
                        const noHeader = gotoLink.hasAttribute("data-goto-header") ? true : false;
                        const gotoSpeed = gotoLink.dataset.gotoSpeed ? gotoLink.dataset.gotoSpeed : 500;
                        const offsetTop = gotoLink.dataset.gotoTop ? parseInt(gotoLink.dataset.gotoTop) : 0;
                        if (flsModules.fullpage) {
                            const fullpageSection = document.querySelector(`${gotoLinkSelector}`).closest("[data-fp-section]");
                            const fullpageSectionId = fullpageSection ? +fullpageSection.dataset.fpId : null;
                            if (fullpageSectionId !== null) {
                                flsModules.fullpage.switchingSection(fullpageSectionId);
                                document.documentElement.classList.contains("menu-open") ? menuClose() : null;
                            }
                        } else gotoBlock(gotoLinkSelector, noHeader, gotoSpeed, offsetTop);
                        e.preventDefault();
                    }
                } else if (e.type === "watcherCallback" && e.detail) {
                    const entry = e.detail.entry;
                    const targetElement = entry.target;
                    if (targetElement.dataset.watch === "navigator") {
                        document.querySelector(`[data-goto]._navigator-active`);
                        let navigatorCurrentItem;
                        if (targetElement.id && document.querySelector(`[data-goto="#${targetElement.id}"]`)) navigatorCurrentItem = document.querySelector(`[data-goto="#${targetElement.id}"]`); else if (targetElement.classList.length) for (let index = 0; index < targetElement.classList.length; index++) {
                            const element = targetElement.classList[index];
                            if (document.querySelector(`[data-goto=".${element}"]`)) {
                                navigatorCurrentItem = document.querySelector(`[data-goto=".${element}"]`);
                                break;
                            }
                        }
                        if (entry.isIntersecting) navigatorCurrentItem ? navigatorCurrentItem.classList.add("_navigator-active") : null; else navigatorCurrentItem ? navigatorCurrentItem.classList.remove("_navigator-active") : null;
                    }
                }
            }
            if (getHash()) {
                let goToHash;
                if (document.querySelector(`#${getHash()}`)) goToHash = `#${getHash()}`; else if (document.querySelector(`.${getHash()}`)) goToHash = `.${getHash()}`;
                goToHash ? gotoBlock(goToHash, true, 500, 20) : null;
            }
        }
        setTimeout((() => {
            if (addWindowScrollEvent) {
                let windowScroll = new Event("windowScroll");
                window.addEventListener("scroll", (function(e) {
                    document.dispatchEvent(windowScroll);
                }));
            }
        }), 0);
        var __defProp = Object.defineProperty;
        var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, {
            enumerable: true,
            configurable: true,
            writable: true,
            value
        }) : obj[key] = value;
        var __publicField = (obj, key, value) => {
            __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
            return value;
        };
        const EMAIL_REGEXP = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        const INTEGER_REGEXP = /^-?[0-9]\d*$/;
        const PASSWORD_REGEXP = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
        const STRONG_PASSWORD_REGEXP = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        const isEmpty = value => {
            let newVal = value;
            if (typeof value === "string") newVal = value.trim();
            return !newVal;
        };
        const isEmail = value => EMAIL_REGEXP.test(value);
        const isLengthMoreThanMax = (value, len) => value.length > len;
        const isLengthLessThanMin = (value, len) => value.length < len;
        const isNumber = value => {
            if (typeof value !== "string") return false;
            return !isNaN(+value) && !isNaN(parseFloat(value));
        };
        const isInteger = value => INTEGER_REGEXP.test(value);
        const isPassword = value => PASSWORD_REGEXP.test(value);
        const isStrongPassword = value => STRONG_PASSWORD_REGEXP.test(value);
        const isNumberMoreThanMax = (value, len) => value > len;
        const isNumberLessThanMin = (value, len) => value < len;
        const isInvalidOrEmptyString = value => typeof value !== "string" || value === "";
        var Rules = (Rules2 => {
            Rules2["Required"] = "required";
            Rules2["Email"] = "email";
            Rules2["MinLength"] = "minLength";
            Rules2["MaxLength"] = "maxLength";
            Rules2["Password"] = "password";
            Rules2["Number"] = "number";
            Rules2["Integer"] = "integer";
            Rules2["MaxNumber"] = "maxNumber";
            Rules2["MinNumber"] = "minNumber";
            Rules2["StrongPassword"] = "strongPassword";
            Rules2["CustomRegexp"] = "customRegexp";
            Rules2["MinFilesCount"] = "minFilesCount";
            Rules2["MaxFilesCount"] = "maxFilesCount";
            Rules2["Files"] = "files";
            return Rules2;
        })(Rules || {});
        var GroupRules = (GroupRules2 => {
            GroupRules2["Required"] = "required";
            return GroupRules2;
        })(GroupRules || {});
        var CustomStyleTagIds = (CustomStyleTagIds2 => {
            CustomStyleTagIds2["Label"] = "label";
            CustomStyleTagIds2["LabelArrow"] = "labelArrow";
            return CustomStyleTagIds2;
        })(CustomStyleTagIds || {});
        const defaultDictionary = [ {
            key: Rules.Required,
            dict: {
                en: "The field is required"
            }
        }, {
            key: Rules.Email,
            dict: {
                en: "Email has invalid format"
            }
        }, {
            key: Rules.MaxLength,
            dict: {
                en: "The field must contain a maximum of :value characters"
            }
        }, {
            key: Rules.MinLength,
            dict: {
                en: "The field must contain a minimum of :value characters"
            }
        }, {
            key: Rules.Password,
            dict: {
                en: "Password must contain minimum eight characters, at least one letter and one number"
            }
        }, {
            key: Rules.StrongPassword,
            dict: {
                en: "Password should contain minimum eight characters, at least one uppercase letter, one lowercase letter, one number and one special character"
            }
        }, {
            key: Rules.Number,
            dict: {
                en: "Value should be a number"
            }
        }, {
            key: Rules.MaxNumber,
            dict: {
                en: "Number should be less or equal than :value"
            }
        }, {
            key: Rules.MinNumber,
            dict: {
                en: "Number should be more or equal than :value"
            }
        }, {
            key: Rules.MinFilesCount,
            dict: {
                en: "Files count should be more or equal than :value"
            }
        }, {
            key: Rules.MaxFilesCount,
            dict: {
                en: "Files count should be less or equal than :value"
            }
        }, {
            key: Rules.Files,
            dict: {
                en: "Uploaded files have one or several invalid properties (extension/size/type etc)."
            }
        } ];
        const DEFAULT_ERROR_FIELD_MESSAGE = "Value is incorrect";
        const isPromise = val => typeof val === "object" && val !== null && "then" in val && typeof val.then === "function";
        const getNodeParents = el => {
            let elem = el;
            const els = [];
            while (elem) {
                els.unshift(elem);
                elem = elem.parentNode;
            }
            return els;
        };
        const getClosestParent = (groups, parents) => {
            const reversedParents = [ ...parents ].reverse();
            for (let i = 0, len = reversedParents.length; i < len; ++i) {
                const parent = reversedParents[i];
                for (const key in groups) {
                    const group = groups[key];
                    if (group.groupElem === parent) return [ key, group ];
                }
            }
            return null;
        };
        const getClassList = classList => {
            if (Array.isArray(classList)) return classList.filter((cls => cls.length > 0));
            if (typeof classList === "string" && classList.trim()) return [ ...classList.split(" ").filter((cls => cls.length > 0)) ];
            return [];
        };
        const isElement = element => element instanceof Element || element instanceof HTMLDocument;
        const errorLabelCss = `.just-validate-error-label[data-tooltip=true]{position:fixed;padding:4px 8px;background:#423f3f;color:#fff;white-space:nowrap;z-index:10;border-radius:4px;transform:translateY(-5px)}.just-validate-error-label[data-tooltip=true]:before{content:'';width:0;height:0;border-left:solid 5px transparent;border-right:solid 5px transparent;border-bottom:solid 5px #423f3f;position:absolute;z-index:3;display:block;bottom:-5px;transform:rotate(180deg);left:calc(50% - 5px)}.just-validate-error-label[data-tooltip=true][data-direction=left]{transform:translateX(-5px)}.just-validate-error-label[data-tooltip=true][data-direction=left]:before{right:-7px;bottom:auto;left:auto;top:calc(50% - 2px);transform:rotate(90deg)}.just-validate-error-label[data-tooltip=true][data-direction=right]{transform:translateX(5px)}.just-validate-error-label[data-tooltip=true][data-direction=right]:before{right:auto;bottom:auto;left:-7px;top:calc(50% - 2px);transform:rotate(-90deg)}.just-validate-error-label[data-tooltip=true][data-direction=bottom]{transform:translateY(5px)}.just-validate-error-label[data-tooltip=true][data-direction=bottom]:before{right:auto;bottom:auto;left:calc(50% - 5px);top:-5px;transform:rotate(0)}`;
        const TOOLTIP_ARROW_HEIGHT = 5;
        const defaultGlobalConfig = {
            errorFieldStyle: {
                color: "#b81111",
                border: "1px solid #B81111"
            },
            errorFieldCssClass: "just-validate-error-field",
            successFieldCssClass: "just-validate-success-field",
            errorLabelStyle: {
                color: "#b81111"
            },
            errorLabelCssClass: "just-validate-error-label",
            successLabelCssClass: "just-validate-success-label",
            focusInvalidField: true,
            lockForm: true,
            testingMode: false,
            validateBeforeSubmitting: false,
            submitFormAutomatically: false
        };
        class JustValidate {
            constructor(form, globalConfig, dictLocale) {
                __publicField(this, "form", null);
                __publicField(this, "fields", {});
                __publicField(this, "groupFields", {});
                __publicField(this, "errors", {});
                __publicField(this, "isValid", false);
                __publicField(this, "isSubmitted", false);
                __publicField(this, "globalConfig", defaultGlobalConfig);
                __publicField(this, "errorLabels", {});
                __publicField(this, "successLabels", {});
                __publicField(this, "eventListeners", []);
                __publicField(this, "dictLocale", defaultDictionary);
                __publicField(this, "currentLocale", "en");
                __publicField(this, "customStyleTags", {});
                __publicField(this, "onSuccessCallback");
                __publicField(this, "onFailCallback");
                __publicField(this, "onValidateCallback");
                __publicField(this, "tooltips", []);
                __publicField(this, "lastScrollPosition");
                __publicField(this, "isScrollTick");
                __publicField(this, "fieldIds", new Map);
                __publicField(this, "getKeyByFieldSelector", (field => this.fieldIds.get(field)));
                __publicField(this, "getFieldSelectorByKey", (key => {
                    for (const [fieldSelector, k] of this.fieldIds) if (key === k) return fieldSelector;
                    return;
                }));
                __publicField(this, "getCompatibleFields", (() => {
                    const fields = {};
                    Object.keys(this.fields).forEach((key => {
                        let newKey = key;
                        const fieldSelector = this.getFieldSelectorByKey(key);
                        if (typeof fieldSelector === "string") newKey = fieldSelector;
                        fields[newKey] = {
                            ...this.fields[key]
                        };
                    }));
                    return fields;
                }));
                __publicField(this, "setKeyByFieldSelector", (field => {
                    if (this.fieldIds.has(field)) return this.fieldIds.get(field);
                    const key = String(this.fieldIds.size + 1);
                    this.fieldIds.set(field, key);
                    return key;
                }));
                __publicField(this, "refreshAllTooltips", (() => {
                    this.tooltips.forEach((item => {
                        item.refresh();
                    }));
                }));
                __publicField(this, "handleDocumentScroll", (() => {
                    this.lastScrollPosition = window.scrollY;
                    if (!this.isScrollTick) {
                        window.requestAnimationFrame((() => {
                            this.refreshAllTooltips();
                            this.isScrollTick = false;
                        }));
                        this.isScrollTick = true;
                    }
                }));
                __publicField(this, "formSubmitHandler", (ev => {
                    ev.preventDefault();
                    this.isSubmitted = true;
                    this.validateHandler(ev);
                }));
                __publicField(this, "handleFieldChange", (target => {
                    let foundKey;
                    for (const key in this.fields) {
                        const field = this.fields[key];
                        if (field.elem === target) {
                            foundKey = key;
                            break;
                        }
                    }
                    if (!foundKey) return;
                    this.fields[foundKey].touched = true;
                    this.validateField(foundKey, true);
                }));
                __publicField(this, "handleGroupChange", (target => {
                    let foundKey;
                    for (const key in this.groupFields) {
                        const group = this.groupFields[key];
                        if (group.elems.find((elem => elem === target))) {
                            foundKey = key;
                            break;
                        }
                    }
                    if (!foundKey) return;
                    this.groupFields[foundKey].touched = true;
                    this.validateGroup(foundKey, true);
                }));
                __publicField(this, "handlerChange", (ev => {
                    if (!ev.target) return;
                    this.handleFieldChange(ev.target);
                    this.handleGroupChange(ev.target);
                    this.renderErrors();
                }));
                this.initialize(form, globalConfig, dictLocale);
            }
            initialize(form, globalConfig, dictLocale) {
                this.form = null;
                this.errors = {};
                this.isValid = false;
                this.isSubmitted = false;
                this.globalConfig = defaultGlobalConfig;
                this.errorLabels = {};
                this.successLabels = {};
                this.eventListeners = [];
                this.customStyleTags = {};
                this.tooltips = [];
                this.currentLocale = "en";
                if (typeof form === "string") {
                    const elem = document.querySelector(form);
                    if (!elem) throw Error(`Form with ${form} selector not found! Please check the form selector`);
                    this.setForm(elem);
                } else if (form instanceof HTMLFormElement) this.setForm(form); else throw Error(`Form selector is not valid. Please specify a string selector or a DOM element.`);
                this.globalConfig = {
                    ...defaultGlobalConfig,
                    ...globalConfig
                };
                if (dictLocale) this.dictLocale = [ ...dictLocale, ...defaultDictionary ];
                if (this.isTooltip()) {
                    const styleTag = document.createElement("style");
                    styleTag.textContent = errorLabelCss;
                    this.customStyleTags[CustomStyleTagIds.Label] = document.head.appendChild(styleTag);
                    this.addListener("scroll", document, this.handleDocumentScroll);
                }
            }
            getLocalisedString(rule, ruleValue, customMsg) {
                var _a;
                const search = customMsg != null ? customMsg : rule;
                let localisedStr = (_a = this.dictLocale.find((item => item.key === search))) == null ? void 0 : _a.dict[this.currentLocale];
                if (!localisedStr) if (customMsg) localisedStr = customMsg;
                if (localisedStr && ruleValue !== void 0) switch (rule) {
                  case Rules.MaxLength:
                  case Rules.MinLength:
                  case Rules.MaxNumber:
                  case Rules.MinNumber:
                  case Rules.MinFilesCount:
                  case Rules.MaxFilesCount:
                    localisedStr = localisedStr.replace(":value", String(ruleValue));
                }
                return localisedStr || customMsg || DEFAULT_ERROR_FIELD_MESSAGE;
            }
            getFieldErrorMessage(fieldRule, elem) {
                const msg = typeof fieldRule.errorMessage === "function" ? fieldRule.errorMessage(this.getElemValue(elem), this.fields) : fieldRule.errorMessage;
                return this.getLocalisedString(fieldRule.rule, fieldRule.value, msg);
            }
            getFieldSuccessMessage(successMessage, elem) {
                const msg = typeof successMessage === "function" ? successMessage(this.getElemValue(elem), this.fields) : successMessage;
                return this.getLocalisedString(void 0, void 0, msg);
            }
            getGroupErrorMessage(groupRule) {
                return this.getLocalisedString(groupRule.rule, void 0, groupRule.errorMessage);
            }
            getGroupSuccessMessage(groupRule) {
                if (!groupRule.successMessage) return;
                return this.getLocalisedString(void 0, void 0, groupRule.successMessage);
            }
            setFieldInvalid(key, fieldRule) {
                this.fields[key].isValid = false;
                this.fields[key].errorMessage = this.getFieldErrorMessage(fieldRule, this.fields[key].elem);
            }
            setFieldValid(key, successMessage) {
                this.fields[key].isValid = true;
                if (successMessage !== void 0) this.fields[key].successMessage = this.getFieldSuccessMessage(successMessage, this.fields[key].elem);
            }
            setGroupInvalid(key, groupRule) {
                this.groupFields[key].isValid = false;
                this.groupFields[key].errorMessage = this.getGroupErrorMessage(groupRule);
            }
            setGroupValid(key, groupRule) {
                this.groupFields[key].isValid = true;
                this.groupFields[key].successMessage = this.getGroupSuccessMessage(groupRule);
            }
            getElemValue(elem) {
                switch (elem.type) {
                  case "checkbox":
                    return elem.checked;

                  case "file":
                    return elem.files;

                  default:
                    return elem.value;
                }
            }
            validateGroupRule(key, elems, groupRule) {
                switch (groupRule.rule) {
                  case GroupRules.Required:
                    if (elems.every((elem => !elem.checked))) this.setGroupInvalid(key, groupRule); else this.setGroupValid(key, groupRule);
                }
            }
            validateFieldRule(key, elem, fieldRule, afterInputChanged = false) {
                const ruleValue = fieldRule.value;
                const elemValue = this.getElemValue(elem);
                if (fieldRule.plugin) {
                    const result = fieldRule.plugin(elemValue, this.getCompatibleFields());
                    if (!result) this.setFieldInvalid(key, fieldRule);
                    return;
                }
                switch (fieldRule.rule) {
                  case Rules.Required:
                    if (isEmpty(elemValue)) this.setFieldInvalid(key, fieldRule);
                    break;

                  case Rules.Email:
                    if (isInvalidOrEmptyString(elemValue)) break;
                    if (!isEmail(elemValue)) this.setFieldInvalid(key, fieldRule);
                    break;

                  case Rules.MaxLength:
                    if (ruleValue === void 0) {
                        console.error(`Value for ${fieldRule.rule} rule for [${key}] field is not defined. The field will be always invalid.`);
                        this.setFieldInvalid(key, fieldRule);
                        break;
                    }
                    if (typeof ruleValue !== "number") {
                        console.error(`Value for ${fieldRule.rule} rule for [${key}] should be a number. The field will be always invalid.`);
                        this.setFieldInvalid(key, fieldRule);
                        break;
                    }
                    if (isInvalidOrEmptyString(elemValue)) break;
                    if (isLengthMoreThanMax(elemValue, ruleValue)) this.setFieldInvalid(key, fieldRule);
                    break;

                  case Rules.MinLength:
                    if (ruleValue === void 0) {
                        console.error(`Value for ${fieldRule.rule} rule for [${key}] field is not defined. The field will be always invalid.`);
                        this.setFieldInvalid(key, fieldRule);
                        break;
                    }
                    if (typeof ruleValue !== "number") {
                        console.error(`Value for ${fieldRule.rule} rule for [${key}] should be a number. The field will be always invalid.`);
                        this.setFieldInvalid(key, fieldRule);
                        break;
                    }
                    if (isInvalidOrEmptyString(elemValue)) break;
                    if (isLengthLessThanMin(elemValue, ruleValue)) this.setFieldInvalid(key, fieldRule);
                    break;

                  case Rules.Password:
                    if (isInvalidOrEmptyString(elemValue)) break;
                    if (!isPassword(elemValue)) this.setFieldInvalid(key, fieldRule);
                    break;

                  case Rules.StrongPassword:
                    if (isInvalidOrEmptyString(elemValue)) break;
                    if (!isStrongPassword(elemValue)) this.setFieldInvalid(key, fieldRule);
                    break;

                  case Rules.Number:
                    if (isInvalidOrEmptyString(elemValue)) break;
                    if (!isNumber(elemValue)) this.setFieldInvalid(key, fieldRule);
                    break;

                  case Rules.Integer:
                    if (isInvalidOrEmptyString(elemValue)) break;
                    if (!isInteger(elemValue)) this.setFieldInvalid(key, fieldRule);
                    break;

                  case Rules.MaxNumber:
                    {
                        if (ruleValue === void 0) {
                            console.error(`Value for ${fieldRule.rule} rule for [${key}] field is not defined. The field will be always invalid.`);
                            this.setFieldInvalid(key, fieldRule);
                            break;
                        }
                        if (typeof ruleValue !== "number") {
                            console.error(`Value for ${fieldRule.rule} rule for [${key}] field should be a number. The field will be always invalid.`);
                            this.setFieldInvalid(key, fieldRule);
                            break;
                        }
                        if (isInvalidOrEmptyString(elemValue)) break;
                        const num = +elemValue;
                        if (Number.isNaN(num) || isNumberMoreThanMax(num, ruleValue)) this.setFieldInvalid(key, fieldRule);
                        break;
                    }

                  case Rules.MinNumber:
                    {
                        if (ruleValue === void 0) {
                            console.error(`Value for ${fieldRule.rule} rule for [${key}] field is not defined. The field will be always invalid.`);
                            this.setFieldInvalid(key, fieldRule);
                            break;
                        }
                        if (typeof ruleValue !== "number") {
                            console.error(`Value for ${fieldRule.rule} rule for [${key}] field should be a number. The field will be always invalid.`);
                            this.setFieldInvalid(key, fieldRule);
                            break;
                        }
                        if (isInvalidOrEmptyString(elemValue)) break;
                        const num = +elemValue;
                        if (Number.isNaN(num) || isNumberLessThanMin(num, ruleValue)) this.setFieldInvalid(key, fieldRule);
                        break;
                    }

                  case Rules.CustomRegexp:
                    {
                        if (ruleValue === void 0) {
                            console.error(`Value for ${fieldRule.rule} rule for [${key}] field is not defined. This field will be always invalid.`);
                            this.setFieldInvalid(key, fieldRule);
                            return;
                        }
                        let regexp;
                        try {
                            regexp = new RegExp(ruleValue);
                        } catch (e) {
                            console.error(`Value for ${fieldRule.rule} rule for [${key}] should be a valid regexp. This field will be always invalid.`);
                            this.setFieldInvalid(key, fieldRule);
                            break;
                        }
                        const str = String(elemValue);
                        if (str !== "" && !regexp.test(str)) this.setFieldInvalid(key, fieldRule);
                        break;
                    }

                  case Rules.MinFilesCount:
                    if (ruleValue === void 0) {
                        console.error(`Value for ${fieldRule.rule} rule for [${key}] field is not defined. This field will be always invalid.`);
                        this.setFieldInvalid(key, fieldRule);
                        break;
                    }
                    if (typeof ruleValue !== "number") {
                        console.error(`Value for ${fieldRule.rule} rule for [${key}] field should be a number. The field will be always invalid.`);
                        this.setFieldInvalid(key, fieldRule);
                        break;
                    }
                    if (Number.isFinite(elemValue == null ? void 0 : elemValue.length) && elemValue.length < ruleValue) {
                        this.setFieldInvalid(key, fieldRule);
                        break;
                    }
                    break;

                  case Rules.MaxFilesCount:
                    if (ruleValue === void 0) {
                        console.error(`Value for ${fieldRule.rule} rule for [${key}] field is not defined. This field will be always invalid.`);
                        this.setFieldInvalid(key, fieldRule);
                        break;
                    }
                    if (typeof ruleValue !== "number") {
                        console.error(`Value for ${fieldRule.rule} rule for [${key}] field should be a number. The field will be always invalid.`);
                        this.setFieldInvalid(key, fieldRule);
                        break;
                    }
                    if (Number.isFinite(elemValue == null ? void 0 : elemValue.length) && elemValue.length > ruleValue) {
                        this.setFieldInvalid(key, fieldRule);
                        break;
                    }
                    break;

                  case Rules.Files:
                    {
                        if (ruleValue === void 0) {
                            console.error(`Value for ${fieldRule.rule} rule for [${key}] field is not defined. This field will be always invalid.`);
                            this.setFieldInvalid(key, fieldRule);
                            return;
                        }
                        if (typeof ruleValue !== "object") {
                            console.error(`Value for ${fieldRule.rule} rule for [${key}] field should be an object. This field will be always invalid.`);
                            this.setFieldInvalid(key, fieldRule);
                            return;
                        }
                        const filesConfig = ruleValue.files;
                        if (typeof filesConfig !== "object") {
                            console.error(`Value for ${fieldRule.rule} rule for [${key}] field should be an object with files array. This field will be always invalid.`);
                            this.setFieldInvalid(key, fieldRule);
                            return;
                        }
                        const isFilePropsInvalid = (file, fileConfig) => {
                            const minSizeInvalid = Number.isFinite(fileConfig.minSize) && file.size < fileConfig.minSize;
                            const maxSizeInvalid = Number.isFinite(fileConfig.maxSize) && file.size > fileConfig.maxSize;
                            const nameInvalid = Array.isArray(fileConfig.names) && !fileConfig.names.includes(file.name);
                            const extInvalid = Array.isArray(fileConfig.extensions) && !fileConfig.extensions.includes(file.name.split(".")[file.name.split(".").length - 1]);
                            const typeInvalid = Array.isArray(fileConfig.types) && !fileConfig.types.includes(file.type);
                            return minSizeInvalid || maxSizeInvalid || nameInvalid || extInvalid || typeInvalid;
                        };
                        if (typeof elemValue === "object" && elemValue !== null) for (let fileIdx = 0, len = elemValue.length; fileIdx < len; ++fileIdx) {
                            const file = elemValue.item(fileIdx);
                            if (!file) {
                                this.setFieldInvalid(key, fieldRule);
                                break;
                            }
                            const filesInvalid = isFilePropsInvalid(file, filesConfig);
                            if (filesInvalid) {
                                this.setFieldInvalid(key, fieldRule);
                                break;
                            }
                        }
                        break;
                    }

                  default:
                    {
                        if (typeof fieldRule.validator !== "function") {
                            console.error(`Validator for custom rule for [${key}] field should be a function. This field will be always invalid.`);
                            this.setFieldInvalid(key, fieldRule);
                            return;
                        }
                        const result = fieldRule.validator(elemValue, this.getCompatibleFields());
                        if (typeof result !== "boolean" && typeof result !== "function") console.error(`Validator return value for [${key}] field should be boolean or function. It will be cast to boolean.`);
                        if (typeof result === "function") if (afterInputChanged) this.fields[key].asyncCheckPending = true; else {
                            this.fields[key].asyncCheckPending = false;
                            const promise = result();
                            if (!isPromise(promise)) {
                                console.error(`Validator function for custom rule for [${key}] field should return a Promise. This field will be always invalid.`);
                                this.setFieldInvalid(key, fieldRule);
                                return;
                            }
                            return promise.then((resp => {
                                if (!resp) this.setFieldInvalid(key, fieldRule);
                            })).catch((() => {
                                this.setFieldInvalid(key, fieldRule);
                            }));
                        }
                        if (!result) this.setFieldInvalid(key, fieldRule);
                    }
                }
            }
            isFormValid() {
                let isValid = true;
                for (let i = 0, len = Object.values(this.fields).length; i < len; ++i) {
                    const item = Object.values(this.fields)[i];
                    if (item.isValid === void 0) {
                        isValid = void 0;
                        break;
                    }
                    if (item.isValid === false) {
                        isValid = false;
                        break;
                    }
                }
                for (let i = 0, len = Object.values(this.groupFields).length; i < len; ++i) {
                    const item = Object.values(this.groupFields)[i];
                    if (item.isValid === void 0) {
                        isValid = void 0;
                        break;
                    }
                    if (item.isValid === false) {
                        isValid = false;
                        break;
                    }
                }
                return isValid;
            }
            validateField(key, afterInputChanged = false) {
                var _a;
                const field = this.fields[key];
                field.isValid = true;
                const promises = [];
                [ ...field.rules ].reverse().forEach((rule => {
                    const res = this.validateFieldRule(key, field.elem, rule, afterInputChanged);
                    if (isPromise(res)) promises.push(res);
                }));
                if (field.isValid) this.setFieldValid(key, (_a = field.config) == null ? void 0 : _a.successMessage);
                return Promise.allSettled(promises).finally((() => {
                    var _a2;
                    if (afterInputChanged) (_a2 = this.onValidateCallback) == null ? void 0 : _a2.call(this, {
                        isValid: this.isFormValid(),
                        isSubmitted: this.isSubmitted,
                        fields: this.getCompatibleFields(),
                        groups: {
                            ...this.groupFields
                        }
                    });
                }));
            }
            revalidateField(fieldSelector) {
                if (typeof fieldSelector !== "string" && !isElement(fieldSelector)) throw Error(`Field selector is not valid. Please specify a string selector or a valid DOM element.`);
                const key = this.getKeyByFieldSelector(fieldSelector);
                if (!key || !this.fields[key]) {
                    console.error(`Field not found. Check the field selector.`);
                    return Promise.reject();
                }
                return new Promise((resolve => {
                    this.validateField(key, true).finally((() => {
                        this.clearFieldStyle(key);
                        this.clearFieldLabel(key);
                        this.renderFieldError(key, true);
                        resolve(!!this.fields[key].isValid);
                    }));
                }));
            }
            revalidateGroup(groupSelector) {
                if (typeof groupSelector !== "string" && !isElement(groupSelector)) throw Error(`Group selector is not valid. Please specify a string selector or a valid DOM element.`);
                const key = this.getKeyByFieldSelector(groupSelector);
                if (!key || !this.groupFields[key]) {
                    console.error(`Group not found. Check the group selector.`);
                    return Promise.reject();
                }
                return new Promise((resolve => {
                    this.validateGroup(key).finally((() => {
                        this.clearFieldLabel(key);
                        this.renderGroupError(key, true);
                        resolve(!!this.groupFields[key].isValid);
                    }));
                }));
            }
            validateGroup(key, afterInputChanged = false) {
                const group = this.groupFields[key];
                const promises = [];
                [ ...group.rules ].reverse().forEach((rule => {
                    const res = this.validateGroupRule(key, group.elems, rule);
                    if (isPromise(res)) promises.push(res);
                }));
                return Promise.allSettled(promises).finally((() => {
                    var _a;
                    if (afterInputChanged) (_a = this.onValidateCallback) == null ? void 0 : _a.call(this, {
                        isValid: this.isFormValid(),
                        isSubmitted: this.isSubmitted,
                        fields: this.getCompatibleFields(),
                        groups: {
                            ...this.groupFields
                        }
                    });
                }));
            }
            focusInvalidField() {
                for (const key in this.fields) {
                    const field = this.fields[key];
                    if (!field.isValid) {
                        setTimeout((() => field.elem.focus()), 0);
                        break;
                    }
                }
            }
            afterSubmitValidation(forceRevalidation = false) {
                this.renderErrors(forceRevalidation);
                if (this.globalConfig.focusInvalidField) this.focusInvalidField();
            }
            validate(forceRevalidation = false) {
                return new Promise((resolve => {
                    const promises = [];
                    Object.keys(this.fields).forEach((key => {
                        const promise = this.validateField(key);
                        if (isPromise(promise)) promises.push(promise);
                    }));
                    Object.keys(this.groupFields).forEach((key => {
                        const promise = this.validateGroup(key);
                        if (isPromise(promise)) promises.push(promise);
                    }));
                    Promise.allSettled(promises).then((() => {
                        var _a;
                        this.afterSubmitValidation(forceRevalidation);
                        (_a = this.onValidateCallback) == null ? void 0 : _a.call(this, {
                            isValid: this.isFormValid(),
                            isSubmitted: this.isSubmitted,
                            fields: this.getCompatibleFields(),
                            groups: {
                                ...this.groupFields
                            }
                        });
                        resolve(!!promises.length);
                    }));
                }));
            }
            revalidate() {
                return new Promise((resolve => {
                    this.validateHandler(void 0, true).finally((() => {
                        if (this.globalConfig.focusInvalidField) this.focusInvalidField();
                        resolve(this.isValid);
                    }));
                }));
            }
            validateHandler(ev, forceRevalidation = false) {
                if (this.globalConfig.lockForm) this.lockForm();
                return this.validate(forceRevalidation).finally((() => {
                    var _a, _b, _c;
                    if (this.globalConfig.lockForm) this.unlockForm();
                    if (this.isValid) {
                        (_a = this.onSuccessCallback) == null ? void 0 : _a.call(this, ev);
                        if (this.globalConfig.submitFormAutomatically) (_b = ev == null ? void 0 : ev.currentTarget) == null ? void 0 : _b.submit();
                    } else (_c = this.onFailCallback) == null ? void 0 : _c.call(this, this.getCompatibleFields(), this.groupFields);
                }));
            }
            setForm(form) {
                this.form = form;
                this.form.setAttribute("novalidate", "novalidate");
                this.removeListener("submit", this.form, this.formSubmitHandler);
                this.addListener("submit", this.form, this.formSubmitHandler);
            }
            addListener(type, elem, handler) {
                elem.addEventListener(type, handler);
                this.eventListeners.push({
                    type,
                    elem,
                    func: handler
                });
            }
            removeListener(type, elem, handler) {
                elem.removeEventListener(type, handler);
                this.eventListeners = this.eventListeners.filter((item => item.type !== type || item.elem !== elem));
            }
            addField(fieldSelector, rules, config) {
                if (typeof fieldSelector !== "string" && !isElement(fieldSelector)) throw Error(`Field selector is not valid. Please specify a string selector or a valid DOM element.`);
                let elem;
                if (typeof fieldSelector === "string") elem = this.form.querySelector(fieldSelector); else elem = fieldSelector;
                if (!elem) throw Error(`Field doesn't exist in the DOM! Please check the field selector.`);
                if (!Array.isArray(rules) || !rules.length) throw Error(`Rules argument should be an array and should contain at least 1 element.`);
                rules.forEach((item => {
                    if (!("rule" in item || "validator" in item || "plugin" in item)) throw Error(`Rules argument must contain at least one rule or validator property.`);
                    if (!item.validator && !item.plugin && (!item.rule || !Object.values(Rules).includes(item.rule))) throw Error(`Rule should be one of these types: ${Object.values(Rules).join(", ")}. Provided value: ${item.rule}`);
                }));
                const key = this.setKeyByFieldSelector(fieldSelector);
                this.fields[key] = {
                    elem,
                    rules,
                    isValid: void 0,
                    touched: false,
                    config
                };
                this.setListeners(elem);
                if (this.isSubmitted || this.globalConfig.validateBeforeSubmitting) this.validateField(key);
                return this;
            }
            removeField(fieldSelector) {
                if (typeof fieldSelector !== "string" && !isElement(fieldSelector)) throw Error(`Field selector is not valid. Please specify a string selector or a valid DOM element.`);
                const key = this.getKeyByFieldSelector(fieldSelector);
                if (!key || !this.fields[key]) {
                    console.error(`Field not found. Check the field selector.`);
                    return this;
                }
                const type = this.getListenerType(this.fields[key].elem.type);
                this.removeListener(type, this.fields[key].elem, this.handlerChange);
                this.clearErrors();
                delete this.fields[key];
                return this;
            }
            removeGroup(group) {
                if (typeof group !== "string") throw Error(`Group selector is not valid. Please specify a string selector.`);
                const key = this.getKeyByFieldSelector(group);
                if (!key || !this.groupFields[key]) {
                    console.error(`Group not found. Check the group selector.`);
                    return this;
                }
                this.groupFields[key].elems.forEach((elem => {
                    const type = this.getListenerType(elem.type);
                    this.removeListener(type, elem, this.handlerChange);
                }));
                this.clearErrors();
                delete this.groupFields[key];
                return this;
            }
            addRequiredGroup(groupField, errorMessage, config, successMessage) {
                if (typeof groupField !== "string" && !isElement(groupField)) throw Error(`Group selector is not valid. Please specify a string selector or a valid DOM element.`);
                let elem;
                if (typeof groupField === "string") elem = this.form.querySelector(groupField); else elem = groupField;
                if (!elem) throw Error(`Group selector not found! Please check the group selector.`);
                const inputs = elem.querySelectorAll("input");
                const childrenInputs = Array.from(inputs).filter((input => {
                    const parent = getClosestParent(this.groupFields, getNodeParents(input));
                    if (!parent) return true;
                    return parent[1].elems.find((elem2 => elem2 !== input));
                }));
                const key = this.setKeyByFieldSelector(groupField);
                this.groupFields[key] = {
                    rules: [ {
                        rule: GroupRules.Required,
                        errorMessage,
                        successMessage
                    } ],
                    groupElem: elem,
                    elems: childrenInputs,
                    touched: false,
                    isValid: void 0,
                    config
                };
                inputs.forEach((input => {
                    this.setListeners(input);
                }));
                return this;
            }
            getListenerType(type) {
                switch (type) {
                  case "checkbox":
                  case "select-one":
                  case "file":
                  case "radio":
                    return "change";

                  default:
                    return "input";
                }
            }
            setListeners(elem) {
                const type = this.getListenerType(elem.type);
                this.removeListener(type, elem, this.handlerChange);
                this.addListener(type, elem, this.handlerChange);
            }
            clearFieldLabel(key) {
                var _a, _b;
                (_a = this.errorLabels[key]) == null ? void 0 : _a.remove();
                (_b = this.successLabels[key]) == null ? void 0 : _b.remove();
            }
            clearFieldStyle(key) {
                var _a, _b, _c, _d;
                const field = this.fields[key];
                const errorStyle = ((_a = field.config) == null ? void 0 : _a.errorFieldStyle) || this.globalConfig.errorFieldStyle;
                Object.keys(errorStyle).forEach((key2 => {
                    field.elem.style[key2] = "";
                }));
                const successStyle = ((_b = field.config) == null ? void 0 : _b.successFieldStyle) || this.globalConfig.successFieldStyle || {};
                Object.keys(successStyle).forEach((key2 => {
                    field.elem.style[key2] = "";
                }));
                field.elem.classList.remove(...getClassList(((_c = field.config) == null ? void 0 : _c.errorFieldCssClass) || this.globalConfig.errorFieldCssClass), ...getClassList(((_d = field.config) == null ? void 0 : _d.successFieldCssClass) || this.globalConfig.successFieldCssClass));
            }
            clearErrors() {
                var _a, _b;
                Object.keys(this.errorLabels).forEach((key => this.errorLabels[key].remove()));
                Object.keys(this.successLabels).forEach((key => this.successLabels[key].remove()));
                for (const key in this.fields) this.clearFieldStyle(key);
                for (const key in this.groupFields) {
                    const group = this.groupFields[key];
                    const errorStyle = ((_a = group.config) == null ? void 0 : _a.errorFieldStyle) || this.globalConfig.errorFieldStyle;
                    Object.keys(errorStyle).forEach((key2 => {
                        group.elems.forEach((elem => {
                            var _a2;
                            elem.style[key2] = "";
                            elem.classList.remove(...getClassList(((_a2 = group.config) == null ? void 0 : _a2.errorFieldCssClass) || this.globalConfig.errorFieldCssClass));
                        }));
                    }));
                    const successStyle = ((_b = group.config) == null ? void 0 : _b.successFieldStyle) || this.globalConfig.successFieldStyle || {};
                    Object.keys(successStyle).forEach((key2 => {
                        group.elems.forEach((elem => {
                            var _a2;
                            elem.style[key2] = "";
                            elem.classList.remove(...getClassList(((_a2 = group.config) == null ? void 0 : _a2.successFieldCssClass) || this.globalConfig.successFieldCssClass));
                        }));
                    }));
                }
                this.tooltips = [];
            }
            isTooltip() {
                return !!this.globalConfig.tooltip;
            }
            lockForm() {
                const elems = this.form.querySelectorAll("input, textarea, button, select");
                for (let i = 0, len = elems.length; i < len; ++i) {
                    elems[i].setAttribute("data-just-validate-fallback-disabled", elems[i].disabled ? "true" : "false");
                    elems[i].setAttribute("disabled", "disabled");
                    elems[i].style.pointerEvents = "none";
                    elems[i].style.webkitFilter = "grayscale(100%)";
                    elems[i].style.filter = "grayscale(100%)";
                }
            }
            unlockForm() {
                const elems = this.form.querySelectorAll("input, textarea, button, select");
                for (let i = 0, len = elems.length; i < len; ++i) {
                    if (elems[i].getAttribute("data-just-validate-fallback-disabled") !== "true") elems[i].removeAttribute("disabled");
                    elems[i].style.pointerEvents = "";
                    elems[i].style.webkitFilter = "";
                    elems[i].style.filter = "";
                }
            }
            renderTooltip(elem, errorLabel, position) {
                var _a;
                const {top, left, width, height} = elem.getBoundingClientRect();
                const errorLabelRect = errorLabel.getBoundingClientRect();
                const pos = position || ((_a = this.globalConfig.tooltip) == null ? void 0 : _a.position);
                switch (pos) {
                  case "left":
                    errorLabel.style.top = `${top + height / 2 - errorLabelRect.height / 2}px`;
                    errorLabel.style.left = `${left - errorLabelRect.width - TOOLTIP_ARROW_HEIGHT}px`;
                    break;

                  case "top":
                    errorLabel.style.top = `${top - errorLabelRect.height - TOOLTIP_ARROW_HEIGHT}px`;
                    errorLabel.style.left = `${left + width / 2 - errorLabelRect.width / 2}px`;
                    break;

                  case "right":
                    errorLabel.style.top = `${top + height / 2 - errorLabelRect.height / 2}px`;
                    errorLabel.style.left = `${left + width + TOOLTIP_ARROW_HEIGHT}px`;
                    break;

                  case "bottom":
                    errorLabel.style.top = `${top + height + TOOLTIP_ARROW_HEIGHT}px`;
                    errorLabel.style.left = `${left + width / 2 - errorLabelRect.width / 2}px`;
                    break;
                }
                errorLabel.dataset.direction = pos;
                const refresh = () => {
                    this.renderTooltip(elem, errorLabel, position);
                };
                return {
                    refresh
                };
            }
            createErrorLabelElem(key, errorMessage, config) {
                const errorLabel = document.createElement("div");
                errorLabel.innerHTML = errorMessage;
                const customErrorLabelStyle = this.isTooltip() ? config == null ? void 0 : config.errorLabelStyle : (config == null ? void 0 : config.errorLabelStyle) || this.globalConfig.errorLabelStyle;
                Object.assign(errorLabel.style, customErrorLabelStyle);
                errorLabel.classList.add(...getClassList((config == null ? void 0 : config.errorLabelCssClass) || this.globalConfig.errorLabelCssClass), "just-validate-error-label");
                if (this.isTooltip()) errorLabel.dataset.tooltip = "true";
                if (this.globalConfig.testingMode) errorLabel.dataset.testId = `error-label-${key}`;
                this.errorLabels[key] = errorLabel;
                return errorLabel;
            }
            createSuccessLabelElem(key, successMessage, config) {
                if (successMessage === void 0) return null;
                const successLabel = document.createElement("div");
                successLabel.innerHTML = successMessage;
                const customSuccessLabelStyle = (config == null ? void 0 : config.successLabelStyle) || this.globalConfig.successLabelStyle;
                Object.assign(successLabel.style, customSuccessLabelStyle);
                successLabel.classList.add(...getClassList((config == null ? void 0 : config.successLabelCssClass) || this.globalConfig.successLabelCssClass), "just-validate-success-label");
                if (this.globalConfig.testingMode) successLabel.dataset.testId = `success-label-${key}`;
                this.successLabels[key] = successLabel;
                return successLabel;
            }
            renderErrorsContainer(label, errorsContainer) {
                const container = errorsContainer || this.globalConfig.errorsContainer;
                if (typeof container === "string") {
                    const elem = this.form.querySelector(container);
                    if (elem) {
                        elem.appendChild(label);
                        return true;
                    } else console.error(`Error container with ${container} selector not found. Errors will be rendered as usual`);
                }
                if (container instanceof Element) {
                    container.appendChild(label);
                    return true;
                }
                if (container !== void 0) console.error(`Error container not found. It should be a string or existing Element. Errors will be rendered as usual`);
                return false;
            }
            renderGroupLabel(elem, label, errorsContainer, isSuccess) {
                if (!isSuccess) {
                    const renderedInErrorsContainer = this.renderErrorsContainer(label, errorsContainer);
                    if (renderedInErrorsContainer) return;
                }
                elem.appendChild(label);
            }
            renderFieldLabel(elem, label, errorsContainer, isSuccess) {
                var _a, _b, _c, _d, _e, _f, _g;
                if (!isSuccess) {
                    const renderedInErrorsContainer = this.renderErrorsContainer(label, errorsContainer);
                    if (renderedInErrorsContainer) return;
                }
                if (elem.type === "checkbox" || elem.type === "radio") {
                    const labelElem = document.querySelector(`label[for="${elem.getAttribute("id")}"]`);
                    if (((_b = (_a = elem.parentElement) == null ? void 0 : _a.tagName) == null ? void 0 : _b.toLowerCase()) === "label") (_d = (_c = elem.parentElement) == null ? void 0 : _c.parentElement) == null ? void 0 : _d.appendChild(label); else if (labelElem) (_e = labelElem.parentElement) == null ? void 0 : _e.appendChild(label); else (_f = elem.parentElement) == null ? void 0 : _f.appendChild(label);
                } else (_g = elem.parentElement) == null ? void 0 : _g.appendChild(label);
            }
            showLabels(fields, isError) {
                Object.keys(fields).forEach(((fieldName, i) => {
                    const error = fields[fieldName];
                    const key = this.getKeyByFieldSelector(fieldName);
                    if (!key || !this.fields[key]) {
                        console.error(`Field not found. Check the field selector.`);
                        return;
                    }
                    const field = this.fields[key];
                    field.isValid = !isError;
                    this.clearFieldStyle(key);
                    this.clearFieldLabel(key);
                    this.renderFieldError(key, false, error);
                    if (i === 0 && this.globalConfig.focusInvalidField) setTimeout((() => field.elem.focus()), 0);
                }));
            }
            showErrors(fields) {
                if (typeof fields !== "object") throw Error("[showErrors]: Errors should be an object with key: value format");
                this.showLabels(fields, true);
            }
            showSuccessLabels(fields) {
                if (typeof fields !== "object") throw Error("[showSuccessLabels]: Labels should be an object with key: value format");
                this.showLabels(fields, false);
            }
            renderFieldError(key, forced = false, message) {
                var _a, _b, _c, _d, _e, _f;
                const field = this.fields[key];
                if (field.isValid === false) this.isValid = false;
                if (field.isValid === void 0 || !forced && !this.isSubmitted && !field.touched && message === void 0) return;
                if (field.isValid) {
                    if (!field.asyncCheckPending) {
                        const successLabel = this.createSuccessLabelElem(key, message !== void 0 ? message : field.successMessage, field.config);
                        if (successLabel) this.renderFieldLabel(field.elem, successLabel, (_a = field.config) == null ? void 0 : _a.errorsContainer, true);
                        field.elem.classList.add(...getClassList(((_b = field.config) == null ? void 0 : _b.successFieldCssClass) || this.globalConfig.successFieldCssClass));
                    }
                    return;
                }
                field.elem.classList.add(...getClassList(((_c = field.config) == null ? void 0 : _c.errorFieldCssClass) || this.globalConfig.errorFieldCssClass));
                const errorLabel = this.createErrorLabelElem(key, message !== void 0 ? message : field.errorMessage, field.config);
                this.renderFieldLabel(field.elem, errorLabel, (_d = field.config) == null ? void 0 : _d.errorsContainer);
                if (this.isTooltip()) this.tooltips.push(this.renderTooltip(field.elem, errorLabel, (_f = (_e = field.config) == null ? void 0 : _e.tooltip) == null ? void 0 : _f.position));
            }
            renderGroupError(key, force = true) {
                var _a, _b, _c, _d;
                const group = this.groupFields[key];
                if (group.isValid === false) this.isValid = false;
                if (group.isValid === void 0 || !force && !this.isSubmitted && !group.touched) return;
                if (group.isValid) {
                    group.elems.forEach((elem => {
                        var _a2, _b2;
                        Object.assign(elem.style, ((_a2 = group.config) == null ? void 0 : _a2.successFieldStyle) || this.globalConfig.successFieldStyle);
                        elem.classList.add(...getClassList(((_b2 = group.config) == null ? void 0 : _b2.successFieldCssClass) || this.globalConfig.successFieldCssClass));
                    }));
                    const successLabel = this.createSuccessLabelElem(key, group.successMessage, group.config);
                    if (successLabel) this.renderGroupLabel(group.groupElem, successLabel, (_a = group.config) == null ? void 0 : _a.errorsContainer, true);
                    return;
                }
                this.isValid = false;
                group.elems.forEach((elem => {
                    var _a2, _b2;
                    Object.assign(elem.style, ((_a2 = group.config) == null ? void 0 : _a2.errorFieldStyle) || this.globalConfig.errorFieldStyle);
                    elem.classList.add(...getClassList(((_b2 = group.config) == null ? void 0 : _b2.errorFieldCssClass) || this.globalConfig.errorFieldCssClass));
                }));
                const errorLabel = this.createErrorLabelElem(key, group.errorMessage, group.config);
                this.renderGroupLabel(group.groupElem, errorLabel, (_b = group.config) == null ? void 0 : _b.errorsContainer);
                if (this.isTooltip()) this.tooltips.push(this.renderTooltip(group.groupElem, errorLabel, (_d = (_c = group.config) == null ? void 0 : _c.tooltip) == null ? void 0 : _d.position));
            }
            renderErrors(forceRevalidation = false) {
                if (!this.isSubmitted && !forceRevalidation && !this.globalConfig.validateBeforeSubmitting) return;
                this.clearErrors();
                this.isValid = true;
                for (const key in this.groupFields) this.renderGroupError(key);
                for (const key in this.fields) this.renderFieldError(key);
            }
            destroy() {
                this.eventListeners.forEach((event => {
                    this.removeListener(event.type, event.elem, event.func);
                }));
                Object.keys(this.customStyleTags).forEach((key => {
                    this.customStyleTags[key].remove();
                }));
                this.clearErrors();
                if (this.globalConfig.lockForm) this.unlockForm();
            }
            refresh() {
                this.destroy();
                if (!this.form) console.error("Cannot initialize the library! Form is not defined"); else {
                    this.initialize(this.form, this.globalConfig);
                    Object.keys(this.fields).forEach((key => {
                        const fieldSelector = this.getFieldSelectorByKey(key);
                        if (fieldSelector) this.addField(fieldSelector, [ ...this.fields[key].rules ], this.fields[key].config);
                    }));
                }
            }
            setCurrentLocale(locale) {
                if (typeof locale !== "string" && locale !== void 0) {
                    console.error("Current locale should be a string");
                    return;
                }
                this.currentLocale = locale;
                if (this.isSubmitted) this.validate();
            }
            onSuccess(callback) {
                this.onSuccessCallback = callback;
                return this;
            }
            onFail(callback) {
                this.onFailCallback = callback;
                return this;
            }
            onValidate(callback) {
                this.onValidateCallback = callback;
                return this;
            }
        }
        var sweetalert2_all = __webpack_require__(455);
        const orderForm = document.getElementById("order-block");
        const orderName = orderForm.querySelector('input[name="name"]');
        const orderPhone = orderForm.querySelector('input[name="phone"]');
        const orderCountry = orderForm.querySelector('input[name="country"]');
        const firstValidator = new JustValidate(orderForm);
        firstValidator.addField(orderName, [ {
            rule: "required",
            errorMessage: "Имя является обязательным полем"
        }, {
            rule: "customRegexp",
            value: /^[A-Za-zА-Яа-яЁёҐґЄєІіЇї]*$/,
            errorMessage: "Имя должно содержать только буквы"
        }, {
            rule: "minLength",
            value: 3,
            errorMessage: "Имя короткое"
        } ]).addField(orderPhone, [ {
            rule: "required",
            errorMessage: "Телефон является обязательным полем"
        }, {
            rule: "minLength",
            value: 7,
            errorMessage: "Телефон короткий"
        } ]).addField(orderCountry, [ {
            rule: "required",
            errorMessage: "Страна является обязательным полем"
        }, {
            rule: "customRegexp",
            value: /^[A-Za-zА-Яа-яЁёҐґЄєІіЇї]*$/,
            errorMessage: "Название страны должно содержать только буквы"
        }, {
            rule: "minLength",
            value: 3,
            errorMessage: "Название страны слишком короткое"
        } ]).onSuccess((event => {
            fetch("/form-submit", {
                method: "POST",
                body: new FormData(event.target),
                headers: {
                    "X-CSRF-TOKEN": document.querySelector('meta[name="csrf-token"]').getAttribute("content")
                }
            }).then((response => {
                if (response.ok) {
                    sweetalert2_all.fire({
                        icon: "success",
                        titleText: "Заявка отправлена!",
                        text: "Ожидайте от меня звонка",
                        showConfirmButton: false,
                        timer: 3e3,
                        showCloseButton: true,
                        closeButtonAriaLabel: "Закрыть",
                        customClass: {
                            popup: "custom-popup",
                            closeButton: "custom-close-btn"
                        },
                        color: "#080708",
                        background: "#ebebeb"
                    });
                    event.target.reset();
                }
            })).catch((error => {
                console.log(error.text);
            }));
        }));
        menuInit();
        spollers();
        pageNavigation();
    })();
})();