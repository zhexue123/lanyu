/*
 * Window Blue Feather · per-canvas shader warm-up, Godot 4.7.2 GLES3.
 * Only for this build's two colour-only environments. Remove this adapter
 * or open ?fullShaders=1 if a Sky/radiance texture is ever introduced.
 * Install after <canvas> and before engine.startGame(). No prototype changes.
 */
(function (scope) {
  'use strict';
  const prefix = '#version 300 es\n#define DISABLE_REFLECTION_PROBE\n#define USE_RADIANCE_MAP\n#define BASE_PASS\n#define APPLY_TONEMAPPING\n';
  const emptyVS = '#version 300 es\nvoid main(){gl_Position=vec4(2.0,2.0,2.0,1.0);}';
  const emptyFS = '#version 300 es\nprecision mediump float;out vec4 absent;void main(){absent=vec4(0.0);}';
  // Stable cache key for both full, generated GLSL strings, including their
  // lengths, the shader stage and all embedded material code. Two separate
  // integer checksums catch changes in either source or compiler settings.
  function key(text) {
    let a = 2166136261, b = 5381;
    for (let i = 0; i < text.length; ++i) {
      const c = text.charCodeAt(i);
      a = Math.imul(a ^ c, 16777619);
      b = Math.imul(b, 33) ^ c;
    }
    return [text.length, a >>> 0, b >>> 0].map(n => n.toString(36)).join('.');
  }
  scope.installFeatherWebGL = function (canvas, manifest, opts = {}) {
    const allowed = new Set(Array.isArray(manifest) ? manifest : []);
    const off = opts.enabled === false || new URLSearchParams(location.search).get('fullShaders') === '1';
    const audit = opts.audit === true;
    const result = { enabled: !off && allowed.size > 0, observed: 0, replaced: 0, misses: 0, unexpected: 0 };
    if (!canvas || (!result.enabled && !audit)) return result;
    const original = canvas.getContext;
    const installed = new WeakSet();
    canvas.getContext = function (type, ...rest) {
      const gl = original.call(this, type, ...rest);
      if (!gl || type !== 'webgl2' || installed.has(gl)) return gl;
      installed.add(gl);
      const candidates = new WeakMap(), linked = new WeakMap(), warm = new WeakSet();
      const source = gl.shaderSource, attach = gl.attachShader, detach = gl.detachShader, link = gl.linkProgram;
      gl.shaderSource = function (shader, text) {
        if (typeof text === 'string' && text.startsWith(prefix) &&
            text.includes('#define MAX_FORWARD_LIGHTS ') && text.includes('#define MAX_LIGHT_DATA_STRUCTS ')) {
          candidates.set(shader, key(text));
        } else candidates.delete(shader);
        return source.call(this, shader, text);
      };
      gl.attachShader = function (program, shader) {
        let pair = linked.get(program);
        if (!pair) { pair = new Set(); linked.set(program, pair); }
        pair.add(shader);
        return attach.call(this, program, shader);
      };
      gl.detachShader = function (program, shader) {
        linked.get(program)?.delete(shader);
        return detach.call(this, program, shader);
      };
      gl.linkProgram = function (program) {
        const pair = linked.get(program);
        if (pair && pair.size === 2) {
          const [a,b] = pair;
          if (candidates.has(a) && candidates.has(b)) {
            const firstVertex = this.getShaderParameter(a, this.SHADER_TYPE) === this.VERTEX_SHADER;
            const vertex = firstVertex ? a : b, fragment = firstVertex ? b : a;
            const id = candidates.get(vertex) + '/' + candidates.get(fragment);
            result.observed++;
            if (audit) {
              if (!result.keys) result.keys = [];
              result.keys.push(id);
              warm.add(program);
            }
            // Never alter a single stage on its own. A changed material, web
            // template, feature set or driver must first pass a fresh audit.
            if (result.enabled && allowed.has(id)) {
              source.call(this, vertex, emptyVS); this.compileShader(vertex);
              source.call(this, fragment, emptyFS); this.compileShader(fragment);
              result.replaced++;
            } else result.misses++;
          }
        }
        return link.call(this, program);
      };
      // Only the local test harness pays for per-draw verification.
      if (audit) {
        let active = false;
        const use = gl.useProgram;
        gl.useProgram = function (program) {
          active = warm.has(program);
          return use.call(this, program);
        };
        for (const method of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced','drawRangeElements']) {
          const draw = gl[method];
          if (!draw) continue;
          gl[method] = function (...args) {
            if (active && result.unexpected++ === 0) console.error('Radiance-enabled shader was drawn. Use fullShaders=1.');
            return draw.apply(this, args);
          };
        }
      }
      return gl;
    };
    return result;
  };
})(globalThis);

window.fState=installFeatherWebGL(document.getElementById('canvas'),["12rj.4ib00n.mwlctd/1xkv.1ubl78i.l8ljhw","12s6.1ew1rjd.1lavvh9/1xli.18c93w4.tef4eg","12s8.1xq2ivl.tou61v/1xlk.1v6tgxo.1rm7ofq","12sw.8ggwfx.1ps3acf/1xm8.oy3t00.xdkive","1310.1d8fxp2.1yfpemo/244v.1lorkng.1jys7tq","131n.inuhgs.1o0bt7w/245i.9i6knu.1l7ulwi","131p.7xnobo.3yzv9u/245k.7b9r0y.dixue4","132d.1yso4h4.e029gu/2468.zq23fa.dhpm1s","1ikg.joo7qh.swmhxl/2dgc.myyha7.1bgl1m1","1il3.11qgirz.1gznxo5/2dgz.1tf5ngl.1p0xkk5","1il5.qtplrr.1hpbo97/2dh1.1qswebx.1s07cff","1ilt.1it61qj.1xso5mf/2dhp.14k63wh.13mg9zr","1iqo.1ch6lw2.1zgz9c/2dhw.ps7nfg.oday00","1iqo.1gjxtvl.9be0o3/2dhw.1c4ximt.v9eueb","1iqo.kldykv.1aeowip/2dhw.1lfrtwb.t948o1","1iqo.qzyxs0.aw411i/2dhw.1o85mt6.10wb486","1irb.197e3qo.11wxg58/2dij.11k82ga.uodogs","1irb.1nybqqb.6ovefz/2dij.1gnq0n3.wsmvdr","1irb.1q73y6a.ciqc3e/2dij.1am0abw.w9l0a","1irb.1x2ofhx.179yx0d/2dij.oamqnt.1v2xrz1","1ird.18tqtij.1o7m23l/2dil.1gjt0d3.1wess2p","1ird.oxhk4a.voaxl0/2dil.1fetajo.e5q9yc","1ird.p1y4ug.8t4dvm/2dil.6iu4hu.wn13z6","1ird.yyrmgd.n4b68z/2dil.1835asx.qdp4mb","1is1.17obgan.10s9i5/2dj9.1rvlgl7.jhzuot","1is1.18mcdbq.1esy1vc/2dj9.1i4clqo.z5xd94","1is1.1gj92p8.1l6kjb2/2dj9.5aahh2.ox8ezi","1is1.1rbds8h.zgsswv/2dj9.wzsp4l.drhpjz","pwi.y7tknl.1r3pldr/1ws3.x3jz9b.cta3pb","px5.l2xegl.zoxhpf/1wsq.sppvcb.pgdl43","px7.robr8t.h6mknx/1wss.1n1kmer.1dqrsv1","pxv.16obm7d.1rwoech/1wtg.s7nrb.h7pd41","pz2.1n7bimo.157ixwa/1wx9.sp20s7.3ffjqx","pzp.141vl0s.fkax2/1wxw.1keatyj.1bki0o5","pzr.q11cmc.gfoe60/1wxy.10l1v4j.u7iv17","q0f.1fzul3s.1hpl11g/1wym.lvpxov.wdlwiv","q46.s8utqx.1ktlmrl/21a8.nd9r1s.134ipe2","q4h.1ggf9xs.1sfrgbq/1x18.1mfk77b.1a30vcz","q4t.17x8lxr.1yr2131/21av.1s21hbm.ssbzli","q4v.1ywnz53.ca675v/21ax.effh3u.4p1qrs","q54.1l9d6vq.1i59dp6/1x1v.1gfu5up.1pe7l8f","q56.ygg872.1hz3l9g/1x1x.ytvayh.1rnbugx","q5j.12v3nkr.n4kkzj/21bl.pzmrji.1ecd22c","q5u.grcnte.1lyhlso/1x2l.1tw6fi5.1jjmwsd","q6j.w7vg4z.1allajt/1ytg.ybc4wt.yc95db","q75.155szse.18x5q9k/1xur.1okfv3x.13is7bv","q76.1hfzokt.yg8ljp/1yu3.1mlaw53.kgh58z","q78.gqykjp.13vht7v/1yu5.uljdrz.10812ul","q7s.bler5k.pnjef8/1xve.12rj5wb.zxohwn","q7u.6o6r9s.11c1eey/1xvg.4qds5v.yzgiah","q7w.121z1l7.pxkjs5/1z59.7icuce.1c1hzm4","q7w.1tp696p.1ij4ivr/1yut.1mzandn.rmpwcx","q8i.1njmym4.18azf7q/1xw4.1hizy1r.1ccf8rp","q8j.2oapt5.hl826x/1z5w.198nnns.ppwzqo","q8l.d5lb41.1qawrr/1z5y.19a5ejk.krlxqm","q99.yrcptp.jn38m3/1z6m.13s70ro.11ow4tu","q9g.nukqiy.17ul9to/22to.11irnrt.1szwb0j","q9g.nukqiy.17ul9to/2340.aqrfr7.1cq5suz","qa3.yjko5c.cc641s/22ub.3vw48z.urjvjz","qa3.yjko5c.cc641s/234n.1rul0t.1hz2813","qa5.mohr0o.a0dzr2/22ud.1277m57.wnts01","qa5.mohr0o.a0dzr2/234p.jb0q5x.zseqs9","qat.rea0t0.1qdofgi/22v1.53eyy7.2juoxp","qat.rea0t0.1qdofgi/235d.1wadiah.n2e19h","qbf.39fq9.12olpmd/1zi0.19hrmlx.dmq0kv","qc2.jt06mr.1xj6421/1zin.3gyrjj.74y3pv","qc4.1xssmfv.13twnlj/1zip.1jyoh7b.19ajcml","qcs.7uk0bj.pqxq4r/1zjd.rmfrxv.1iw705t","qe6.6r2y5r.tdxp3p/1xmu.kds25e.i23qas","qep.1fm09su.119m664/1xn3.jlv1a9.60y5uf","qes.12gkqof.202uv5/1xng.57gmpu.1yleik0","qes.1usphgt.tu3hsf/1xmc.6toajn.6vy3f5","qet.1n63utx.zimew9/1xnh.1c1tu1c.xziv14","qev.u11ugd.1059uhj/1xnj.mw11ns.1qibrxi","qfc.1myvqq0.1banps0/1xnq.zb5d7r.10euobv","qfe.5nuhmo.1rtn9ry/1xns.5ym9kf.v9p8k5","qff.1xmx2zx.5u93p9/1xo3.bd6wtk.sjw","qff.qu4e7r.11g10mr/1xmz.ficub5.121fnn1","qfh.3dsuyt.1gs75kz/1xo5.1kj2au8.1ig44aa","qfh.pjb6lb.15h8s99/1xn1.1rhfe21.pa579v","qfj.1khxr2x.1mqaiwb/1xo7.40t1hw.1csv00q","qg2.7qako4.1fxofk2/1xog.e1og9f.6h1bu1","qg5.1v718a3.18dwzox/1xnp.9brxa5.7xwmgf","qg5.8beell.jl0zlr/1xot.1dp6flw.1xpt3ny","qhi.11az6a2.56lmtw/1xss.1rp42dv.19vhru7","qhi.11az6a2.56lmtw/1xss.1yu374a.12p0aj2","qi5.6jk9iw.zdenu0/1xtf.1j1h625.9myehf","qi5.6jk9iw.zdenu0/1xtf.wcfnak.1wn6rqq","qi7.1mlewq8.1izbvrq/1xth.1ehtyb9.t02e7h","qi7.1mlewq8.1izbvrq/1xth.88t95g.xzjuks","qi9.t9j4ko.1titdhu/1xun.1x2vykn.7xthlz","qiv.10zc4ik.1bp0t0q/1xu5.b3fjb4.1f7m88g","qiv.10zc4ik.1bp0t0q/1xu5.mby6ht.1wbnyfl","qiw.7p74y6.li3u9a/1xva.w53ht1.83fztn","qiy.15r602e.us4ej4/1xvc.o7uzzh.2kbeqt","qjm.1xrvgeq.17jjbvw/1xw0.nb6crl.1175gd5","qnb.1gs8roi.bv82ha/1xiq.1hznypi.jtecw","qny.7az0v4.1ynalo2/1xjd.1577zpg.3lsoss","qo0.3bmnrs.8rfhjg/1xjf.1qpt530.x7hb8y","qoo.n1b1b0.x8b7lc/1xk3.av9auo.18tc34e","qpw.jm9pgd.15kn0xn/1xnp.1qlms4h.1vt6qst","qqj.sutljz.j5uguf/1xoc.1vuyrrf.yukksx","qql.1c8fyyv.epwurd/1xoe.i1komb.9m64hb","qr9.vckom3.1pl2fwl/1xp2.1cxppj.94y9ub","qse.1g55fr5.11q860n/2mcv.1ryamf0.vjtdyg","qt1.18j82uz.re98p7/2mdi.1w5vvna.1l6yz4k","qt3.12f8f9v.ktnmb9/2mdk.1tdxr4e.1m6mpgq","qtr.1ctua7j.ohcm89/2me8.8r4p4a.1hc4qfq","qvh.xbj25a.416efi/2ni0.1suwf2e.t0uujq","qw4.13gclbw.bezooi/2nin.1hvpso0.e7npy2","qw6.fytqwk.1cqyex8/2nip.cvh6c8.1kfdsdg","qwu.byu708.15rd6wg/2njd.tv7dxw.1fjh23c","r5e.47df28.1cgz75w/1zeb.1gdkid4.2t5so8","r61.1b7ovhy.o91kjc/1zey.16mefiq.ahhlg4","r63.12i78em.ea1jd2/1zf0.otf8iy.1ltbhpm","r6r.cgj46y.1wpnaey/1zfo.1gar5ti.unp1hy","rdm.12hs3vo.136acjy/21cw.zksdio.1dm8c3o","re9.1aqjn1y.1q9usxe/21dj.11u3sny.luofp4","reb.1mti23i.12wx4r0/21dl.1umi7qu.1147c7a","rez.1tzydbu.1g3j6eo/21e9.7ertea.1h41oe2"],{audit:false});
/*
 * Godot 4.7.2, WebGL 2, one dedicated canvas. The last screen blit
 * requests the scissor flag and draw target set by this same context.
 * Keep the two values in step with GL. No framebuffer status is cached.
 * Unknown values and context restoration always go through the driver.
 */
(function (scope) {
  'use strict';
  scope.installFeatherTargets = function (canvas, opts = {}) {
    const report = {enabled:false, mirrored:0, compared:0, mismatch:0};
    if (!canvas || opts.enabled === false || new URLSearchParams(location.search).get('fullTargets') === '1') return report;
    const original = canvas.getContext, installed = new WeakSet();
    canvas.getContext = function (type, ...rest) {
      const gl = original.call(this, type, ...rest);
      if (type !== 'webgl2' || !gl || installed.has(gl)) return gl;
      installed.add(gl);
      const verify = opts.verify === true;
      let tracked = new WeakSet(), draw, scissor;
      const get = gl.getParameter, create = gl.createFramebuffer;
      const bind = gl.bindFramebuffer, remove = gl.deleteFramebuffer;
      report.enabled = true;
      canvas.addEventListener('webglcontextlost', () => {
        report.enabled = false;
        draw = scissor = undefined;
      });
      canvas.addEventListener('webglcontextrestored', () => {
        draw = scissor = undefined;
        tracked = new WeakSet();
        report.enabled = !report.mismatch;
      });
      gl.createFramebuffer = function () {
        const fb = create.call(this);
        if (fb) tracked.add(fb);
        return fb;
      };
      gl.bindFramebuffer = function (target, fb) {
        const result = bind.call(this, target, fb);
        if (target === this.FRAMEBUFFER || target === this.DRAW_FRAMEBUFFER)
          draw = fb === null || tracked.has(fb) ? fb : undefined;
        return result;
      };
      gl.deleteFramebuffer = function (fb) {
        tracked.delete(fb);
        if (draw === fb) draw = undefined;
        return remove.call(this, fb);
      };
      for (const name of ['enable', 'disable']) {
        const set = gl[name];
        gl[name] = function (cap) {
          const result = set.call(this, cap);
          if (cap === this.SCISSOR_TEST) scissor = name === 'enable';
          return result;
        };
      }
      gl.getParameter = function (key) {
        const value = key === this.SCISSOR_TEST ? scissor :
          key === this.DRAW_FRAMEBUFFER_BINDING ? draw : undefined;
        if (!report.enabled || value === undefined) return get.call(this, key);
        report.mirrored++;
        if (!verify) return value;
        const actual = get.call(this, key);
        report.compared++;
        if (actual !== value) {
          report.enabled = false;
          report.mismatch++;
          console.warn('Blue Feather: use native WebGL state after a mismatch.');
        }
        return actual;
      };
      return gl;
    };
    return report;
  };
})(globalThis);

window.fTargets=installFeatherTargets(document.getElementById('canvas'),{verify:false});
