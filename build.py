# -*- coding: utf-8 -*-
# 组装单文件离线 HTML：shell.html + style.css + three.min.js + hmi_data.js + hmi_view.js + app.js
import io, os, sys
here = os.path.dirname(os.path.abspath(__file__))
rd = lambda n: io.open(os.path.join(here, n), encoding='utf-8').read()
shell = rd('shell.html'); css = rd('style.css'); three = rd('three.min.js')
app = ''.join(rd('app_%s.js' % k) for k in 'abcd')
hmi = rd('hmi_data.js') + '\n' + rd('hmi_view.js')
out = (shell.replace('/*__CSS__*/', css).replace('/*__THREE__*/', three)
            .replace('/*__HMI__*/', hmi).replace('/*__APP__*/', app))
name = sys.argv[1] if len(sys.argv) > 1 else 'AS1H卸瓶垛机3D_V1.html'
dst = os.path.join(here, name)
io.open(dst, 'w', encoding='utf-8').write(out)
io.open(os.path.join(here, 'app_check.js'), 'w', encoding='utf-8').write(app)
print('built', dst, len(out))
