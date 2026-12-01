# UT4 · DWEC 期末考试总结（6 分）

> 依据：你给的考试结构 + 仓库里 U4 的全部练习（`DWEC/U4/`）
> 6 分 = **4 个编码题**（0.90 + 1.05 + 1.05 的建对象题，加 **1 个 Patrones 编码题 = 1 分**）+ **1 个理论题**（Características POO，1 分）+ **5 个短答题**（Depuración y documentación，共 1 分）

---

## 0. 分数结构一览

| 板块 | 分值 | 形式 |
|---|---|---|
| 1. 3 ejercicios de crear y probar objetos | 0.90 + 1.05 + 1.05 = **3.00** | 3 个编码题 |
| 2. Características POO | **1.00** | 1 个理论题（1 分） |
| 3. Patrones de software | **1.00** | **1 个编码题**（写 Singleton / Strategy） |
| 4. Depuración y documentación | **1.00** | **5 个短答题**（每题 0.2） |
| **合计** | **6.00** | |

**时间建议**：**4 个编码题占 4 分**（2/3 的分数），时间分 60%；理论 1 题写满 5–8 行；最后 5 个短答每题 1–2 行，别空着。

---

# 板块一（3 分）：3 个「crear y probar objetos」

## 1.1 题目长什么样

和你 `U4_Oblicatorio/Eje1`–`Eje11` 完全一个套路，固定句式：

> «Desarrolla un programa JavaScript que permita … utilizando **\[mecanismo]** … **Comprueba su funcionamiento** mediante …»

- 90% 的题会**指定机制**：`closures / función fábrica`、`class`、`campos privados #`、`extends`、`Object.create()`、`arguments`、`parámetros rest`。
- 一定会有 **"Comprobación del funcionamiento"** 一段，写清要建几个对象、传什么值、打印什么。
- 不要求 HTML / DOM（题目会明说），只要求 **console** 输出。

**评分点（按这 5 条自查）**
1. 能运行、无语法错误；
2. 用对了指定机制（用错机制 = 直接丢大分）；
3. 该私有的真的私有（`#campo`）；
4. 有 `console.log` 测试，且输出与题目要求的文字一致；
5. 方法用 `return` 返回结果（不是在里面 `console.log` 完就算）。

## 1.2 万能骨架

```js
class Nombre {
    #privado;

    constructor(a, b) {
        this.a = a;
        this.#privado = b;
    }

    metodo(x) {
        return `texto ${this.a} ${x}`;
    }
}

const obj = new Nombre("valor", 10);
console.log("...", obj.metodo(3));
```

## 1.3 七种「创建对象」写法（考试可能点名其中一种）

| 方式 | 写法 | 特点 | 你代码里的位置 |
|---|---|---|---|
| 对象字面量 | `const o = { a: 1, m() {} }` | 最简单，一次性 | `Objetos.js` 第 1 行 |
| `new Object()` | `const o = new Object(); o.a = 1;` | 等价于 `{}`，逐条加属性 | `Objetos.js` 第 18 行 |
| 构造函数 | `function A(x){ this.x = x; }` + `new A()` | 老写法，方法在实例上 | `Objetos.js` 第 32 行 |
| 类 | `class A { constructor(x){...} }` | 现代写法，方法在原型上 | `Objetos.js` 第 54 行 |
| 类 + 私有字段 | `class A { #x; }` | 真封装，外部访问报语法错 | `prototipos.js` 第 93 行 |
| `Object.create()` | `Object.create(proto)` | 直接指定原型，可继承方法 | `prototipos.js` 第 17 行 |
| 工厂函数 + 闭包 | `function crear(){ let x; return { m(){ return x; } } }` | 闭包私有，不用 new | `U4_Oblicatorio/Eje1.js` |

## 1.4 题型 A（0.90 分最常见）：对象字面量 + 方法

> 你 `Objetos.js` 里的 `libro` 就是这个模型。

```js
const libro = {
    titulo: "El camino",
    autor: "Miguel Delibes",
    pagina: 224,
    prestado: false,
    mostrarInformacion: function () {
        return "titulo: " + this.titulo + " | autor: " + this.autor +
               " | pagina: " + this.pagina + " | prestado: " + this.prestado;
    }
};

console.log(libro.mostrarInformacion());
```

**易错**
- 方法里必须写 `this.propiedad`，写 `libro.propiedad` 虽然能跑但换个对象就错（`this` 才是"当前对象"）。
- 箭头函数里 `this` 不指向对象 → 对象方法**不要**用箭头函数。
- 输出格式按题目抄，`|`、逗号、单位都算分。

## 1.5 题型 B（1.05 分）：`class` + `#privado` + 方法

> 对应 `U4_Oblicatorio/Eje2.js`。

```js
class TarjetaPuntos {
    #puntos;

    constructor(nombre, puntos) {
        this.nombre = nombre;
        this.#puntos = puntos;
    }

    consultarPuntos() {
        return this.#puntos;
    }

    sumarPuntos(cantidad) {
        if (cantidad <= 0) {
            throw new Error("La cantidad de puntos debe ser mayor que cero");
        }
        this.#puntos += cantidad;
    }
}

const tarjeta = new TarjetaPuntos("Nora", 40);
tarjeta.sumarPuntos(15);
console.log("Puntos:", tarjeta.consultarPuntos());
```

**易错**
- 私有字段**必须先声明** `#puntos;`，否则赋值报 `SyntaxError`。
- 类外写 `obj.#puntos` 是**语法错误**（不是运行错误），整个文件都不执行。
- 题目说"只能通过方法修改"就不要留 public 的同名属性。

## 1.6 题型 C（1.05 分）：继承 + 方法重写

> 对应 `U4_Oblicatorio/Eje7.js`（Aparato / Calefactor）。

```js
class Aparato {
    constructor(horas) {
        this.horas = horas;
    }

    calcularConsumo() {
        return this.horas * 0.1;
    }
}

class Calefactor extends Aparato {
    constructor(horas, potencia) {
        super(horas);          // ① 先 super
        this.potencia = potencia;
    }

    calcularConsumo() {        // ② 重写（override）
        return this.horas * this.potencia;
    }
}

const aparato = new Aparato(4);
const calefactor = new Calefactor(4, 1.5);
console.log("Aparato:", aparato.calcularConsumo(), "kWh");
console.log("Calefactor:", calefactor.calcularConsumo(), "kWh");
```

**易错**
- `super()` 必须在用 `this` 之前，否则 `ReferenceError`。
- 子类不写 `constructor` 时默认帮你 `super(...args)`。
- 同名方法才叫重写；题目要"两个类用同一个方法名、行为不同"就是这个意思。

## 1.7 题型 D：`Object.create()` 原型继承

> 对应 `U4_Oblicatorio/Eje4.js`。

```js
const recursoMuseo = {
    consultarUbicacion() {
        return "Sala principal";
    }
};

const obraDigital = Object.create(recursoMuseo);   // 以它为原型
obraDigital.titulo = "Paisaje interactivo";
obraDigital.formato = "Animación";
obraDigital.mostrarFormato = function () {
    return this.formato;
};

console.log(obraDigital.consultarUbicacion());     // 继承来的方法
console.log(Object.getPrototypeOf(obraDigital) === recursoMuseo); // true
```

**要点**：`Object.create()` 不复制属性，是**原型链**查找；`hasOwnProperty` 区分自有/继承；`Object.create(null)` 创建没有原型的对象。

## 1.8 题型 E：模拟重载（`arguments` / `...rest`）

> 对应 `U4_Oblicatorio/Eje5.js`、`Eje6.js`，和你课堂的 `arguments.js`。

```js
class GeneradorEtiquetas {
    crearEtiqueta() {
        if (arguments.length < 1 || arguments.length > 3) {
            throw new Error("Solo admite uno, dos o tres argumentos");
        }
        const [nombre, categoria, codigo] = arguments;
        if (arguments.length === 1) return `Producto: ${nombre}`;
        if (arguments.length === 2) return `${categoria} - ${nombre}`;
        return `${categoria} - ${nombre} [${codigo}]`;
    }
}
```

```js
class CalculadoraNotas {
    calcularMedia(...notas) {
        if (notas.length === 1) return notas[0];
        const suma = notas.reduce((t, n) => t + n, 0);
        return suma / notas.length;
    }
}
```

**易错**
- `arguments` 只在**普通函数 / 类方法**里有；箭头函数没有。
- 用 `arguments.length` 判断分支，别用形参个数。
- 题目说"其他数量必须抛异常"就一定要 `throw new Error(...)`。

## 1.9 题型 F：闭包工厂（`closures`）

> 对应 `U4_Oblicatorio/Eje1.js`。

```js
function crearContadorAccesos(nombrePagina) {
    let nombre = nombrePagina;
    let contador = 0;

    return {
        registrarAcceso() { contador++; },
        consultarAccesos() { return contador; },
        consultarPagina() { return nombre; },
        reiniciarAccesos() { contador = 0; }
    };
}
```

要点：变量在函数里，返回的方法"记住"了它们 → 外部只能通过方法访问，这就是闭包封装。

## 1.10 题型 G：抽象方法 / 策略雏形

> 对应 `Eje10.js`、`Eje11.js`。

```js
class OperacionPago {
    constructor(cantidad) {
        if (new.target === OperacionPago) {
            throw new Error("No se puede instanciar directamente");
        }
        this.cantidad = cantidad;
    }

    procesar() {
        throw new Error("Debe implementarse en la clase derivada");
    }
}

class PagoTarjeta extends OperacionPago {
    procesar() {
        return `Pago con tarjeta: ${this.cantidad} €`;
    }
}
```

## 1.11 交卷前 12 条自查

1. 文件能跑（`node xxx.js` 无红字）；
2. 机制对不对（class？`Object.create`？`arguments`？闭包？）；
3. 私有字段声明了 `#campo;`；
4. `super()` 在 `this` 之前；
5. 该 `return` 的方法没漏 `return`；
6. 每个 `console.log` 都有中文/西语标签（`console.log("Total:", x)`）；
7. 输出文字与题目要求**逐字**一致（单位、`|`、空格）；
8. 需要抛错的地方用 `throw new Error(...)`；
9. 没有多余的东西（题目没要求就别堆校验、别写一堆抛错测试）；
10. 方法名、属性名按题目给的西语名（`calcularImporte`、`mostrarFicha`…）；
11. 缩进统一 4 空格，不混 Tab；
12. 需要注释的地方只写题目要求的（西语）。

---

# 板块二（1 分，1 题）：Características de la POO

**1 题 1 分**，从下面 5 个方向里抽一个。答案给西语原句（可直接写上去）+ 中文解释。

答题结构（1 分题的写法）：**定义** → **怎么实现**（JS 的机制）→ **一个例子**（用你代码里的类名最好）。

## Q1. ¿Qué es el encapsulamiento y cómo se consigue en JavaScript?

**西语答案**
> El encapsulamiento consiste en ocultar el estado interno de un objeto y permitir el acceso solo a través de métodos públicos. En JavaScript se consigue con **closures** (variables locales capturadas por funciones), con **campos privados `#`** en las clases, y con **getters/setters** que controlan la lectura y la escritura.

**中文**：把状态藏起来，只留方法当接口。三种手段：闭包、`#` 私有字段、getter/setter。

**例子**：`Eje2.js` 的 `#puntos`，`Eje1.js` 的闭包计数器。

## Q2. ¿Qué es la herencia? ¿Cómo se implementa?

**西语答案**
> La herencia permite que una clase (o un objeto) reutilice propiedades y métodos de otra. Con `class` se usa `extends` y `super()`; con objetos se usa `Object.create(prototipo)`. La búsqueda de propiedades sigue la **cadena de prototipos**.

**中文**：子类复用父类。`class ... extends` + `super()`，或者 `Object.create(原型)`，属性查找走原型链。

**加分句**：`Planta` hereda de `ArticuloVivero` (`Eje3.js`)；`obraDigital` 的原型是 `recursoMuseo` (`Eje4.js`)。

## Q3. ¿Qué es el polimorfismo? ¿Qué formas hay en JavaScript?

**西语答案**
> El polimorfismo es la capacidad de que el mismo método tenga comportamientos distintos según el objeto. En JavaScript hay tres formas:
> 1. **Sobrescritura**: la clase derivada redefine un método (`Calefactor.calcularConsumo`).
> 2. **Duck typing**: objetos sin herencia que comparten el mismo método (`SensorHumedad` / `SensorLuz`).
> 3. **Simulación de sobrecarga**: el mismo método se comporta distinto según el número de argumentos, con `arguments` o parámetros rest.

## Q4. ¿Qué es la abstracción y cómo se simula una clase abstracta en JavaScript?

**西语答案**
> La abstracción consiste en definir qué hace un objeto sin concretar cómo lo hace. JavaScript no tiene clases abstractas, así que se simulan de dos maneras: **lanzando un error en el método base** (obliga a sobrescribirlo) y **comprobando `new.target` en el constructor** para impedir instanciar la clase base directamente.

**中文**：抽象 = 只约定行为。JS 用「基类方法抛错」+「`new.target` 阻止直接 new」来模拟。

## Q5. Conceptos sueltos que preguntan mucho

| 概念 | 一句话答案 |
|---|---|
| `this` | 指向调用方法的那个对象；箭头函数不绑定自己的 `this` |
| `new` | 创建空对象 → 指向原型 → 执行构造函数 → 返回对象 |
| `instanceof` | 判断对象是否在某个构造函数的原型链上 |
| `Object.getPrototypeOf(o)` | 取 `o` 的原型 |
| `hasOwnProperty("x")` | 区分自有属性和继承属性 |
| `#campo` | 真私有，类外访问是 **SyntaxError** |
| `static` | 属于类本身，不属于实例 |
| 工厂 vs 构造器 | 工厂 `return` 对象、不用 `new`；构造器用 `new` + `this` |
| `class` vs 函数 | `class` 本质是原型 + 构造函数，但方法不可枚举、必须 `new` |

---

# 板块三（1 分，1 个编码题）：Patrones de software

**这一题也是写代码**，1 分。和板块一同样套路：写类 → 写测试 → 控制台输出。题目会点名机制（Singleton 或 Strategy）并说 «Comprueba su funcionamiento»。

## 3.1 题目长什么样

| 变体 | 典型问法 | 要交的东西 |
|---|---|---|
| Singleton | «Desarrolla un gestor … usando el patrón **Singleton** … Comprueba su funcionamiento mediante dos llamadas al constructor» | 一个类 + 两次 `new` + `a === b` 的验证 |
| Strategy | «… usando el patrón **Strategy** … cambia el criterio durante la ejecución» | 策略基类 + ≥2 个策略 + 上下文 + 换策略的演示 |
| 组合 | 单例管理配置 + 策略算折扣 | 两套都要，各自有测试 |

## 3.2 Singleton 标准实现（背这一段）

```js
class GestorConfiguracion {
    static #instancia = null;          // ① 静态私有字段，保存唯一实例

    #idioma = "español";
    #tema = "claro";

    constructor() {
        if (GestorConfiguracion.#instancia !== null) {
            return GestorConfiguracion.#instancia;   // ② 构造器守卫
        }
        GestorConfiguracion.#instancia = this;
    }

    static obtenerInstancia() {        // ③ 静态入口
        if (GestorConfiguracion.#instancia === null) {
            new GestorConfiguracion();
        }
        return GestorConfiguracion.#instancia;
    }

    consultarIdioma() { return this.#idioma; }
    modificarIdioma(idioma) { this.#idioma = idioma; }
}

const a = new GestorConfiguracion();
const b = new GestorConfiguracion();
a.modificarIdioma("inglés");
console.log(b.consultarIdioma());                            // inglés → 同一对象
console.log("¿Mismo objeto?", a === b);                      // true
console.log("¿Mismo objeto?", GestorConfiguracion.obtenerInstancia() === a); // true
```

**评分点**：`static #instancia` ✓ / 构造器有守卫 `return` ✓ / 静态入口返回同一实例 ✓ / 演示里有 `===` 验证 ✓

## 3.3 Strategy 标准实现（背这一段）

```js
class EstrategiaDescuento {                    // ① 抽象策略
    calcularDescuento(importe) {
        throw new Error("Debe implementarse en la subclase");
    }
}

class DescuentoHabitual extends EstrategiaDescuento {
    calcularDescuento(importe) { return importe * 0.05; }
}

class DescuentoPremium extends EstrategiaDescuento {
    calcularDescuento(importe) { return importe * 0.15; }
}

class CalculadoraImporte {                     // ② 上下文
    #estrategia;

    constructor(estrategia) {
        this.cambiarEstrategia(estrategia);
    }

    cambiarEstrategia(estrategia) {            // ③ 运行期换算法，不新建上下文
        this.#estrategia = estrategia;
    }

    calcularImporteFinal(importe) {            // ④ 委托给策略
        return importe - this.#estrategia.calcularDescuento(importe);
    }
}

const calc = new CalculadoraImporte(new DescuentoHabitual());   // 只用这一个对象
console.log("Habitual:", calc.calcularImporteFinal(200));       // 190
calc.cambiarEstrategia(new DescuentoPremium());
console.log("Premium:", calc.calcularImporteFinal(200));        // 170
```

**评分点**：抽象策略 + ≥2 个具体策略 ✓ / 上下文用私有字段持有策略 ✓ / 有 `cambiarEstrategia()` ✓ / 演示用**同一个** `calc` 换策略、结果不同 ✓

## 3.4 交卷检查（编码题通用）

1. 类名、方法名按题目给的（`GestorConfiguracion`、`calcularImporteFinal`、`cambiarEstrategia`…）；
2. Singleton 一定要有 `a === b` 的验证行；
3. Strategy 一定要有"同一个上下文对象换策略"；
4. `console.log` 输出要能看出差别（比如 190 → 170）；
5. 题目没要求就别加 `instanceof` 校验、别写一堆 `throw` 测试；
6. `node xxx.js` 能跑通，无报错。

## 概念速答（如果题目顺带要求解释）

### Q1. ¿Qué es un patrón de diseño?

**西语答案**
> Un patrón de diseño es una solución general y reutilizable para un problema que aparece repetidamente en el diseño de software. No es código concreto, sino una plantilla de estructura y colaboración entre objetos.

**中文**：设计模式 = 反复出现的问题的通用解法，是结构模板不是代码。

### Q2. Patrón Singleton

**问题**：一个类只能有一个实例，全局访问。
**西语答案**
> Garantiza que una clase tenga **una única instancia** y proporciona un punto de acceso global. En JavaScript se implementa con un campo estático privado (`static #instancia`), un **guardián en el constructor** que devuelve la instancia existente, y un método `static obtenerInstancia()`.

```js
class GestorConfiguracion {
    static #instancia = null;

    constructor() {
        if (GestorConfiguracion.#instancia !== null) {
            return GestorConfiguracion.#instancia;
        }
        GestorConfiguracion.#instancia = this;
    }

    static obtenerInstancia() {
        if (GestorConfiguracion.#instancia === null) {
            new GestorConfiguracion();
        }
        return GestorConfiguracion.#instancia;
    }
}
```

**验证**：`new X() === new X()` 为 `true`。
**用途**：配置、日志、通知管理器、数据库连接。
**风险**：全局状态、难测试、隐式依赖。

### Q3. Patrón Strategy

**问题**：同一件事有多种算法，要能运行时切换，且新增算法不改调用方。
**西语答案**
> Permite definir una familia de algoritmos, encapsular cada uno y hacerlos intercambiables en tiempo de ejecución. El **contexto** guarda una referencia a la **estrategia** y delega en ella; cambiar de estrategia no requiere crear un nuevo objeto de contexto y añadir una estrategia nueva no obliga a modificar el contexto.

```js
class EstrategiaDescuento {
    calcularDescuento(importe) {
        throw new Error("Debe implementarse en la subclase");
    }
}

class DescuentoPremium extends EstrategiaDescuento {
    calcularDescuento(importe) {
        return importe * 0.15;
    }
}

class CalculadoraImporte {
    #estrategia;

    constructor(estrategia) {
        this.cambiarEstrategia(estrategia);
    }

    cambiarEstrategia(estrategia) {
        this.#estrategia = estrategia;
    }

    calcularImporteFinal(importe) {
        return importe - this.#estrategia.calcularDescuento(importe);
    }
}
```

**用途**：折扣、排序、压缩、支付方式、验证规则。

### Q4. Singleton 与 Strategy：区别与选择

| | Singleton | Strategy |
|---|---|---|
| 目的 | 控制**实例数量**（唯一） | 让**算法**可替换 |
| 结构 | 静态字段 + 构造器守卫 | 上下文 + 策略接口 + 多个策略类 |
| 变化点 | 无（不允许变） | 算法（运行时切换） |
| 何时用 | 全局唯一资源 | 同一功能多种算法 |

**西语一句话**：«Singleton resuelve *cuántas instancias*, Strategy resuelve *qué algoritmo*.»

### Q5. Relación con los principios de la POO

**西语答案**
> Los patrones se apoyan en la POO: **encapsulan** lo que varía, usan **composición** en lugar de herencia cuando conviene, y respetan el **principio abierto-cerrado** (abierto a extensión, cerrado a modificación): en Strategy se añade una estrategia nueva sin tocar el contexto.

**其余可点名的模式（背 3 个就够）**
- **Factory**: 用函数/方法创建对象，不暴露 `new` 的细节。
- **Observer**: 一对多订阅，状态变就通知（DOM 事件的 `addEventListener` 就是）。
- **MVC**: 模型 / 视图 / 控制器分离。

---

# 板块四（1 分，5 个短答题）：Depuración y documentación

**5 题共 1 分，每题 0.2**。都是短答/填空式，答对关键词就有分，不用写长段落。

| 题 | 可能问法 | 分值 |
|---|---|---|
| 1 | VS Code 的调试工具与快捷键 | 0.2 |
| 2 | 错误类型（sintaxis / lógica / ejecución）与如何定位 | 0.2 |
| 3 | `console.*` / `try-catch-finally` / `throw` / `debugger` | 0.2 |
| 4 | 文档：注释 / JSDoc / README | 0.2 |
| 5 | 解释某个 bug 的成因，或写 bug 报告 | 0.2 |

## Q1. Herramientas de depuración de VS Code

| 工具 | 快捷键 | 作用 |
|---|---|---|
| Punto de interrupción (breakpoint) | `F9` | 设/删断点 |
| Iniciar depuración | `F5` | 开始调试 |
| Continuar | `F5` | 跑到下一个断点 |
| Paso por encima (step over) | `F10` | 执行一行，不进入函数 |
| Paso por dentro (step into) | `F11` | 进入函数内部 |
| Paso hacia fuera (step out) | `Mayús + F11` | 执行到当前函数结束 |
| Detener | `Mayús + F5` | 结束调试 |
| Consola de depuración | `Ctrl + Shift + Y` | 输表达式看值 |

面板：**Variables**（当前作用域的值）、**Inspección/Watch**（盯住某个表达式）、**Pila de llamadas (Call Stack)**（谁调用了谁）。

**西语一句话**：«Con un breakpoint y la ejecución paso a paso puedo ver en qué momento el valor de una variable deja de ser el esperado.»

## Q2. Tipos de errores y cómo distinguirlos

| 类型 | 西语 | 例子（你文件里的） | 症状 |
|---|---|---|---|
| 语法错误 | error de sintaxis | `prototipos.js:87` `let tipo = tipo;` → `SyntaxError: Identifier 'tipo' has already been declared` | 整个文件不执行 |
| 运行错误 | error de ejecución | `prototipos.js` 里 `persona.#nombre` → `SyntaxError`（私有字段） | 执行到那行才炸 |
| 逻辑错误 | error de lógico | `carrito.js` 里原来写 `total = importe` 而不是 `total = total + importe` | 能跑，结果是错的 |
| 引用错误 | `ReferenceError` | 用了没声明的变量 | 运行时报 |
| 类型错误 | `TypeError` | 对 `undefined` 取属性 / 调用不是函数 | 运行时报 |

**定位流程（4 步）**：看报错的行号 → 设断点 → F10 单步看变量 → 对比"期望值 vs 实际值"。

**carrito.js 的经典题**：期望 275 €，得到 60 €。原因：循环里 `total = importe;` 每轮把累计值覆盖成当前商品金额，最后只剩最后一个商品（30×2 = 60）。改成 `total = total + importe;`（或 `+=`）即可。

## Q3. Técnicas y herramientas de depuración

```js
console.log("valor:", x);        // 最基本
console.table(array);            // 表格看数组/对象
console.error("fallo:", e);      // 红色错误
console.warn("aviso");           // 黄色警告
console.time("t"); /* ... */ console.timeEnd("t"); // 计时
console.assert(x > 0, "x debe ser positivo");      // 条件不成立才输出
debugger;                        // 代码里下断点
```

```js
try {
    riesgo();
} catch (error) {
    console.error("Ha fallado:", error.message);
} finally {
    limpiar();
}
```

**要点**：`try/catch` 捕获**运行时**错误；`throw new Error()` 主动抛；`finally` 一定执行。

## Q4. Documentación: comentarios, JSDoc y README

**西语答案**
> La documentación explica **qué hace** el código (no qué sintaxis usa). Se hace con comentarios de línea (`//`), de bloque (`/* */`), con **JSDoc** para funciones y clases (genera documentación automática) y con un **README** que explica instalación, uso y estructura.

```js
/**
 * Calcula el importe final de una compra aplicando un descuento.
 * @param {number} importe - Importe base en euros.
 * @param {number} descuento - Porcentaje entre 0 y 1.
 * @returns {number} Importe final redondeado a dos decimales.
 * @throws {Error} Si el importe es negativo.
 * @example
 * calcularImporteFinal(200, 0.15); // 170
 */
function calcularImporteFinal(importe, descuento) {
    if (importe < 0) {
        throw new Error("El importe no puede ser negativo");
    }
    return Math.round((importe - importe * descuento) * 100) / 100;
}
```

**JSDoc 常用标签**：`@param {tipo} nombre`、`@returns {tipo}`、`@throws`、`@example`、`@type`、`@class`。

**README 一般包含**：项目名 + 一句话简介、安装/运行方式、文件结构、使用示例、作者/许可证。

**什么该注释**：为什么这么写（决策）、参数/返回值/异常、公共 API。**什么不该**：`i++` 是自增这种废话。

## Q5. Cómo documentar un error (informe de bug)

考试可能让你"解释这个错误的成因"。四段式：

1. **Síntoma**: «Se esperaba 275 € y se obtiene 60 €.»
2. **Localización**: «Se detecta con un breakpoint en la línea del bucle, observando que `total` se reinicia.»
3. **Causa**: «La instrucción `total = importe` sobrescribe el acumulador en cada iteración.»
4. **Solución y verificación**: «Se cambia por `total = total + importe` y se comprueba que la salida coincide con la esperada.»

---

# 速查卡（考前 10 分钟看这一页）

## 六种创建对象

```js
const a = { x: 1, m() { return this.x; } };          // literal
const b = new Object(); b.x = 1;                     // new Object
function C(x) { this.x = x; }                        // constructor
const c = new C(1);
class D { constructor(x) { this.x = x; } }           // class
const d = new D(1);
const e = Object.create({ m() { return 1; } });      // Object.create
function crear(x) { return { x, m() { return x; } }; } // fábrica
```

## 类 + 私有 + 继承

```js
class Base {
    #estado;
    constructor(v) { this.#estado = v; }
    get estado() { return this.#estado; }
    set estado(v) { this.#estado = v; }
    resumen() { return `Estado: ${this.#estado}`; }
}

class Hija extends Base {
    constructor(v, extra) {
        super(v);
        this.extra = extra;
    }
    resumen() { return `${super.resumen()} / ${this.extra}`; }
}
```

## 重载两种

```js
// arguments
m() { if (arguments.length === 1) ... }
// rest
m(...args) { if (args.length === 1) ... }
```

## 常见报错对照

| 报错 | 原因 | 修法 |
|---|---|---|
| `SyntaxError: Private field '#x' must be declared` | 没声明 `#x` | 类体里加 `#x;` |
| `SyntaxError: Private field '#x' must be declared in an enclosing class` | 类外访问私有字段 | 用 getter |
| `ReferenceError: Cannot access 'x' before initialization` | 类里 `this` 用在 `super()` 前 | 先 `super()` |
| `TypeError: Cannot read properties of undefined` | 对象是 `undefined` | 检查上一步赋值 |
| `TypeError: x is not a function` | 名字拼错或不是函数 | 检查方法名 |
| `this` 是 `undefined` | 方法被解构出来单独调用 | 用箭头函数或 `bind` |

## Singleton / Strategy 骨架（编码题速查）

```js
// Singleton：一个实例 + 构造器守卫 + 静态入口
class Gestor {
    static #instancia = null;
    constructor() {
        if (Gestor.#instancia !== null) return Gestor.#instancia;
        Gestor.#instancia = this;
    }
    static obtenerInstancia() {
        if (Gestor.#instancia === null) new Gestor();
        return Gestor.#instancia;
    }
}

// Strategy：抽象策略 + 具体策略 + 上下文（换策略不换上下文）
class Estrategia {
    aplicar(x) { throw new Error("Debe implementarse en la subclase"); }
}
class EstrategiaA extends Estrategia {
    aplicar(x) { return x * 0.05; }
}
class Contexto {
    #estrategia;
    constructor(estrategia) { this.cambiarEstrategia(estrategia); }
    cambiarEstrategia(estrategia) { this.#estrategia = estrategia; }
    ejecutar(x) { return this.#estrategia.aplicar(x); }
}
```

## 调试快捷键

`F9` 断点 · `F5` 开始/继续 · `F10` 跳过 · `F11` 进入 · `Mayús+F11` 跳出 · `Mayús+F5` 停止 · `Ctrl+Shift+Y` 调试控制台

---

# 30 分钟自测（20 题）

**A. 编码（对应 3 分）**
1. 用对象字面量建一个 `Producto`（nombre、precio），方法 `mostrar()` 返回 `"Nombre: X | Precio: Y €"`。
2. 用 `class` + `#saldo` 写 `Cuenta`（ingresar/retirar/consultar），余额不足时 `throw`。
3. 写 `Animal` / `Perro`，`Perro` 重写 `sonido()`，打印两者。
4. 用 `Object.create` 让 `becario` 继承 `empleado` 的 `ficha()`。
5. 用 `arguments` 写 `saludar()`：1 个参数返回名字，2 个参数返回 `"Hola, X Y"`，其他抛错。
6. 用 `...rest` 写 `sumar()`，无参数返回 0。

**B. POO（1 题 1 分，练这 5 个问法）**
7. 封装的定义 + JS 三种实现。
8. `extends` 与 `Object.create` 的区别。
9. 多态三种形式各举一例（用你自己的文件）。
10. 怎么模拟抽象类？两个手段。
11. `instanceof` 与 `hasOwnProperty` 分别判断什么？

**C. Patrones（编码题，1 分）**
12. 写 `GestorConfiguracion` 单例（idioma/tema），验证两次 `new` 是同一对象。
13. 写 `CalculadoraImporte` + 3 个折扣策略，用同一个对象换策略。
14. 写 `CatalogoProductos` + 4 个排序策略（名称 / 价格升降 / 评分降序）。
15. 组合题：单例管理"当前货币"，策略负责换算。
16. 30 行内默写出 Singleton 的构造器守卫。

**D. 调试与文档（5 题 × 0.2）**
17. `F10` 和 `F11` 的区别。
18. `carrito.js` 为什么输出 60 而不是 275？
19. `try/catch/finally` 各自什么时候执行？
20. JSDoc 写一个带 `@param`/`@returns`/`@throws` 的注释。

**答案关键词**
1. `this.nombre`；2. `#saldo`、`if (cantidad > this.#saldo) throw`；3. `super()` + 同名方法；4. `Object.create(empleado)`；5. `arguments.length`；6. `args.length === 0 ? 0 : reduce`；7. 隐藏状态 + 闭包/`#`/getter；8. 前者是类语法、后者直接指定原型对象；9. 重写/鸭子类型/模拟重载；10. 基类抛错 + `new.target`；11. 原型链 vs 自有属性；12–14. 照 3.2 / 3.3 的模板写；15. 单例里注入策略；16. `static #instancia` + 守卫 `return` + `static obtenerInstancia()`；17. 跳过函数 / 进入函数；18. `total = importe` 覆盖累计值；19. catch 出错时、finally 总是；20. `@param {number}`、`@returns {number}`、`@throws {Error}`。

---

## 附：你 U4 文件与考点对应

| 文件 | 内容 | 对应考点 |
|---|---|---|
| `DWEC/U4/Objetos.js` | 6 种建对象写法 + Alumno/Producto | 板块一（全部题型） |
| `DWEC/U4/prototipos.js` | 原型链、`#` 私有、`hasOwnProperty` | 板块二 Q1/Q2/Q5 |
| `DWEC/U4/arguments.js` | `arguments` vs rest（注意：3 参数分支写成 `a*60`，应为 `a*3600`） | 板块一 E、板块四 Q2 |
| `DWEC/U4/carrito.js` | 逻辑错误调试案例（`total = importe`） | 板块四 Q2/Q5 |
| `DWEC/U4/declobjetos.js` | 字面量 + `new Object()` | 板块一 A |
| `DWEC/U4/depuracion.js` | 断点/单步示例 | 板块四 Q1/Q3 |
| `DWEC/U4/U4_Oblicatorio/Eje1–Eje11` | 11 个 POO 必做题 | 板块一 + 板块二 |
| `DWEC/U4/U4_Oblicatorio/Patrones/Eje1–Eje4` | Singleton / Strategy | 板块三 |
