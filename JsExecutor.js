// ==============================================
// JS EXECUTOR
// GitHub Hosted Version
// ==============================================
(function(){
    if(document.getElementById('jsExecContainer')) return;

    const container = document.createElement('div');
    container.id = 'jsExecContainer';
    container.innerHTML = `
    <button id="jsExecBubble" style="position:fixed;bottom:100px;right:20px;width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,#2e7d32,#4CAF50);color:#fff;border:none;font-size:24px;cursor:pointer;z-index:999999;box-shadow:0 4px 15px rgba(46,125,50,0.4);display:flex;align-items:center;justify-content:center;user-select:none">⚡</button>
    <div id="jsExecPanel" style="position:fixed;top:0;left:0;width:100vw;height:100vh;background:rgba(18,18,18,0.97);z-index:999998;display:none;flex-direction:column">
        <div style="background:#1e1e1e;padding:12px 16px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #333">
            <div style="font-size:17px;font-weight:bold;color:#4CAF50">⚡ JS EXECUTOR</div>
            <div style="display:flex;gap:8px">
                <button id="jsRun" style="padding:8px 14px;border:none;border-radius:6px;background:#2e7d32;color:#fff;cursor:pointer">▶ RUN</button>
                <button id="jsClear" style="padding:8px 14px;border:none;border-radius:6px;background:#c62828;color:#fff;cursor:pointer">🗑</button>
                <button id="jsHide" style="padding:8px 14px;border:none;border-radius:6px;background:#f57c00;color:#fff;cursor:pointer">✕</button>
            </div>
        </div>
        <div style="flex:1;display:flex;flex-direction:column;padding:12px;gap:10px">
            <textarea id="jsCodeArea" style="flex:1;background:#1e1e1e;color:#d4d4d4;border:1px solid #444;padding:12px;resize:none;font-family:monospace;font-size:14px;outline:none;border-radius:6px" placeholder="// Write your JS code here..."></textarea>
            <div id="jsOutputArea" style="height:40%;background:#1e1e1e;border:1px solid #444;padding:12px;overflow:auto;font-family:monospace;font-size:13px;white-space:pre-wrap;border-radius:6px;color:#b0b0b0">✅ Ready! Write code and click RUN.</div>
        </div>
    </div>`;
    document.body.appendChild(container);

    let panelOpen = false;
    const bubble = document.getElementById('jsExecBubble');
    const panel = document.getElementById('jsExecPanel');
    const codeArea = document.getElementById('jsCodeArea');
    const outputArea = document.getElementById('jsOutputArea');

    function logResult(text){
        outputArea.innerHTML += `[${new Date().toLocaleTimeString()}] ${text}\n`;
        outputArea.scrollTop = outputArea.scrollHeight;
    }

    bubble.onclick = () => {
        panelOpen = !panelOpen;
        panel.style.display = panelOpen ? 'flex' : 'none';
    };

    document.getElementById('jsHide').onclick = () => {
        panelOpen = false;
        panel.style.display = 'none';
    };

    document.getElementById('jsRun').onclick = () => {
        const code = codeArea.value.trim();
        if(!code) return logResult('⚠️ No code entered');
        try {
            const res = eval(code);
            logResult(`✅ Success → ${res}`);
        } catch(err) {
            logResult(`❌ Error → ${err.message}`);
        }
    };

    document.getElementById('jsClear').onclick = () => {
        outputArea.innerHTML = '✅ Output cleared\n';
    };

    history.pushState(null, null, location.href);
    window.addEventListener('popstate', () => {
        history.pushState(null, null, location.href);
    });
})();
 
