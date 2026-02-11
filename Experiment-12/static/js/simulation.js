// Simulation JavaScript for CyberGuard Lab
// Handles interactive terminal and GMER simulations

// Global simulation state
let simulationState = {
    rkhunter: {
        dbUpdated: false,
        scanRunning: false,
        scanComplete: false,
        threats: []
    },
    gmer: {
        scanRunning: false,
        scanComplete: false,
        scanType: null,
        detectedItems: []
    },
    terminalHistory: []
};

// Terminal output simulation
const terminalOutput = document.getElementById('terminal-output');
const terminalContainer = document.getElementById('rkhunter-terminal');

// Initialize simulation when page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeSimulation();
    populateGMERTabs();
});

function initializeSimulation() {
    // Add welcome message to terminal
    addTerminalLine('Welcome to rkhunter simulation terminal', 'info');
    addTerminalLine('Type commands or use the control panel below', 'info');
    addTerminalLine('', 'normal');
    
    // Initialize GMER simulation
    updateGMERStatus('Ready');
    
    // Add keyboard shortcuts info
    showNotification('Use the control panel buttons to simulate security tool commands', 'info', 5000);
}

// rkhunter simulation functions
function simulateCommand(command) {
    if (simulationState.rkhunter.scanRunning) {
        addTerminalLine('Another scan is already running. Please wait...', 'error');
        return;
    }

    const commandMap = {
        'update': simulateUpdate,
        'check': simulateCheck,
        'report': simulateReport
    };

    if (commandMap[command]) {
        addTerminalLine(`root@security-lab:~$ rkhunter --${command}`, 'command');
        commandMap[command]();
    }
}

function simulateUpdate() {
    addTerminalLine('[ Rootkit Hunter version 1.4.6 ]', 'normal');
    addTerminalLine('', 'normal');
    addTerminalLine('Checking rkhunter data files...', 'normal');
    
    setTimeout(() => {
        addTerminalLine('  Checking file mirrors.dat                                  [ No update ]', 'normal');
        addTerminalLine('  Checking file programs_bad.dat                           [ Updated ]', 'success');
        addTerminalLine('  Checking file backdoorports.dat                          [ No update ]', 'normal');
        addTerminalLine('  Checking file suspscan.dat                               [ Updated ]', 'success');
        addTerminalLine('  Checking file i18n/cn                                    [ No update ]', 'normal');
        addTerminalLine('  Checking file i18n/de                                    [ No update ]', 'normal');
        addTerminalLine('  Checking file i18n/en                                    [ No update ]', 'normal');
        addTerminalLine('', 'normal');
        addTerminalLine('Database update completed successfully.', 'success');
        addTerminalLine('', 'normal');
        
        simulationState.rkhunter.dbUpdated = true;
        showNotification('rkhunter database updated successfully', 'success');
    }, 2000);
}

function simulateCheck() {
    if (!simulationState.rkhunter.dbUpdated) {
        addTerminalLine('Warning: Database not updated recently. Run --update first.', 'warning');
        addTerminalLine('', 'normal');
    }

    simulationState.rkhunter.scanRunning = true;
    addTerminalLine('[ Rootkit Hunter version 1.4.6 ]', 'normal');
    addTerminalLine('', 'normal');
    addTerminalLine('Checking system commands...', 'normal');

    let step = 0;
    const scanSteps = [
        { text: '  Performing \'passwd\' checks', delay: 1000, result: '[ OK ]' },
        { text: '  Performing \'group\' checks', delay: 800, result: '[ OK ]' },
        { text: '  Checking \'bash\' command', delay: 600, result: '[ OK ]' },
        { text: '  Checking \'cat\' command', delay: 500, result: '[ OK ]' },
        { text: '  Checking \'chattr\' command', delay: 400, result: '[ OK ]' },
        { text: '  Checking \'chmod\' command', delay: 300, result: '[ OK ]' },
        { text: '  Checking \'chown\' command', delay: 400, result: '[ OK ]' },
        { text: '  Checking \'cp\' command', delay: 300, result: '[ OK ]' },
        { text: '  Checking \'date\' command', delay: 300, result: '[ OK ]' },
        { text: '  Checking \'df\' command', delay: 400, result: '[ OK ]' },
        { text: '  Checking \'diff\' command', delay: 300, result: '[ OK ]' },
        { text: '  Checking \'dirname\' command', delay: 300, result: '[ OK ]' },
        { text: '  Checking \'dmesg\' command', delay: 400, result: '[ OK ]' },
        { text: '  Checking \'du\' command', delay: 300, result: '[ OK ]' },
        { text: '  Checking \'echo\' command', delay: 200, result: '[ OK ]' },
        { text: '  Checking \'ed\' command', delay: 300, result: '[ OK ]' },
        { text: '  Checking \'egrep\' command', delay: 400, result: '[ OK ]' },
        { text: '  Checking \'env\' command', delay: 300, result: '[ OK ]' },
        { text: '  Checking \'find\' command', delay: 500, result: '[ OK ]' },
        { text: '  Checking \'finger\' command', delay: 400, result: '[ OK ]' }
    ];

    function executeStep() {
        if (step < scanSteps.length) {
            const currentStep = scanSteps[step];
            addTerminalLine(currentStep.text, 'normal', false);
            
            setTimeout(() => {
                // Complete the line with result
                const lastLine = terminalOutput.lastElementChild;
                if (lastLine) {
                    lastLine.innerHTML += `<span class="float-end text-success">${currentStep.result}</span>`;
                }
                
                step++;
                executeStep();
            }, currentStep.delay);
        } else {
            // Scan complete
            setTimeout(() => {
                addTerminalLine('', 'normal');
                addTerminalLine('Checking for rootkits...', 'normal');
                
                setTimeout(() => {
                    // Simulate finding suspicious files
                    addTerminalLine('  Checking for possible rootkits and trojans', 'normal');
                    addTerminalLine('    Scanning /dev for suspicious files        [ Warning ]', 'warning');
                    addTerminalLine('      /dev/.hidden/ssh-scan                    [ Found ]', 'error');
                    addTerminalLine('    Checking for hidden files and directories [ Warning ]', 'warning');
                    addTerminalLine('      /tmp/.ICE-unix/.hidden                   [ Found ]', 'error');
                    addTerminalLine('    Checking system startup files             [ OK ]', 'success');
                    addTerminalLine('    Checking for login backdoors              [ OK ]', 'success');
                    addTerminalLine('    Checking for passwd file changes          [ OK ]', 'success');
                    addTerminalLine('', 'normal');
                    addTerminalLine('System checks completed.', 'normal');
                    addTerminalLine('', 'normal');
                    addTerminalLine('One or more warnings have been found. While this may be a false', 'warning');
                    addTerminalLine('positive, it is recommended to check the logfile for details.', 'warning');
                    addTerminalLine('', 'normal');
                    addTerminalLine('Scan complete. See /var/log/rkhunter.log for details.', 'info');
                    
                    simulationState.rkhunter.scanRunning = false;
                    simulationState.rkhunter.scanComplete = true;
                    simulationState.rkhunter.threats = [
                        '/dev/.hidden/ssh-scan',
                        '/tmp/.ICE-unix/.hidden'
                    ];
                    
                    showNotification('rkhunter scan completed - warnings found!', 'warning');
                }, 2000);
            }, 1000);
        }
    }

    executeStep();
}

function simulateReport() {
    if (!simulationState.rkhunter.scanComplete) {
        addTerminalLine('No scan results available. Run --check first.', 'warning');
        return;
    }

    addTerminalLine('[ Rootkit Hunter version 1.4.6 ]', 'normal');
    addTerminalLine('', 'normal');
    addTerminalLine('Warnings Summary:', 'warning');
    addTerminalLine('================', 'warning');
    addTerminalLine('', 'normal');
    
    simulationState.rkhunter.threats.forEach(threat => {
        addTerminalLine(`Warning: Suspicious file found: ${threat}`, 'warning');
    });
    
    addTerminalLine('', 'normal');
    addTerminalLine('Recommendations:', 'info');
    addTerminalLine('1. Investigate suspicious files manually', 'info');
    addTerminalLine('2. Check file permissions and ownership', 'info');
    addTerminalLine('3. Scan with additional anti-malware tools', 'info');
    addTerminalLine('4. Review system logs for unusual activity', 'info');
    addTerminalLine('', 'normal');
    addTerminalLine('Full report saved to: /var/log/rkhunter.log', 'normal');
}

function addTerminalLine(text, type = 'normal', newLine = true) {
    const line = document.createElement('div');
    line.className = `terminal-line terminal-${type}`;
    
    const typeStyles = {
        'normal': 'color: #00ff00;',
        'command': 'color: #ffffff; font-weight: bold;',
        'success': 'color: #00ff00;',
        'warning': 'color: #ffff00;',
        'error': 'color: #ff4444;',
        'info': 'color: #00ccff;'
    };
    
    line.style.cssText = typeStyles[type] || typeStyles.normal;
    line.innerHTML = text || '&nbsp;';
    
    terminalOutput.appendChild(line);
    
    // Auto-scroll to bottom
    terminalContainer.scrollTop = terminalContainer.scrollHeight;
    
    // Store in history
    simulationState.terminalHistory.push({ text, type });
}

function clearTerminal() {
    terminalOutput.innerHTML = '';
    simulationState.terminalHistory = [];
    addTerminalLine('Terminal cleared.', 'info');
    addTerminalLine('root@security-lab:~$ ', 'command');
}

// GMER simulation functions
function populateGMERTabs() {
    populateServicesTab();
    populateFilesTab();
}

function populateServicesTab() {
    const servicesContainer = document.querySelector('#gmer-services-list .service-list');
    if (!servicesContainer) return;

    const services = [
        { name: 'Windows Security', status: 'Running', pid: '1248', description: 'Core Windows security service' },
        { name: 'Windows Update', status: 'Running', pid: '892', description: 'Automatic update service' },
        { name: 'Windows Defender', status: 'Running', pid: '1456', description: 'Real-time protection service' },
        { name: 'Task Scheduler', status: 'Running', pid: '764', description: 'System task scheduling' },
        { name: 'Print Spooler', status: 'Stopped', pid: '-', description: 'Print queue management' },
        { name: 'Suspicious Service', status: 'Running', pid: '2847', description: 'Unknown service - investigate', suspicious: true }
    ];

    servicesContainer.innerHTML = services.map(service => `
        <div class="service-item ${service.suspicious ? 'suspicious' : ''}" style="
            padding: 10px;
            border-bottom: 1px solid #ddd;
            display: flex;
            justify-content: space-between;
            align-items: center;
            ${service.suspicious ? 'background-color: #fff3cd; border-left: 4px solid #ffc107;' : ''}
        ">
            <div>
                <strong>${service.name}</strong>
                <small class="d-block text-muted">${service.description}</small>
            </div>
            <div class="text-end">
                <span class="badge ${service.status === 'Running' ? 'bg-success' : 'bg-secondary'}">${service.status}</span>
                <small class="d-block">PID: ${service.pid}</small>
            </div>
        </div>
    `).join('');
}

function populateFilesTab() {
    const filesContainer = document.querySelector('#gmer-files-list .files-list');
    if (!filesContainer) return;

    const files = [
        { path: 'C:\\Windows\\System32\\drivers\\etc\\hosts', status: 'Modified', risk: 'medium' },
        { path: 'C:\\Windows\\System32\\kernel32.dll', status: 'OK', risk: 'none' },
        { path: 'C:\\Users\\Public\\Documents\\.hidden\\malware.exe', status: 'Suspicious', risk: 'high' },
        { path: 'C:\\Program Files\\Windows Defender\\MpSvc.dll', status: 'OK', risk: 'none' },
        { path: 'C:\\Temp\\.hidden\\rootkit.sys', status: 'Rootkit', risk: 'critical' },
        { path: 'C:\\Windows\\System32\\ntdll.dll', status: 'OK', risk: 'none' }
    ];

    filesContainer.innerHTML = files.map(file => `
        <div class="file-item ${file.risk !== 'none' ? 'suspicious' : ''}" style="
            padding: 10px;
            border-bottom: 1px solid #ddd;
            ${file.risk === 'critical' ? 'background-color: #f8d7da; border-left: 4px solid #dc3545;' : ''}
            ${file.risk === 'high' ? 'background-color: #fff3cd; border-left: 4px solid #ffc107;' : ''}
            ${file.risk === 'medium' ? 'background-color: #cff4fc; border-left: 4px solid #0dcaf0;' : ''}
        ">
            <div class="d-flex justify-content-between align-items-center">
                <div>
                    <code style="font-size: 12px; color: #333;">${file.path}</code>
                </div>
                <div>
                    <span class="badge ${getBadgeClass(file.status)}">${file.status}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function getBadgeClass(status) {
    const statusMap = {
        'OK': 'bg-success',
        'Modified': 'bg-warning',
        'Suspicious': 'bg-warning',
        'Rootkit': 'bg-danger'
    };
    return statusMap[status] || 'bg-secondary';
}

function gmerScan(scanType) {
    if (simulationState.gmer.scanRunning) {
        showNotification('Scan already in progress', 'warning');
        return;
    }

    simulationState.gmer.scanRunning = true;
    simulationState.gmer.scanType = scanType;
    
    updateGMERStatus('Scanning...');
    showNotification(`Starting ${scanType} scan...`, 'info');

    // Simulate scan progress
    let progress = 0;
    const progressInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
            progress = 100;
            clearInterval(progressInterval);
            completeScan(scanType);
        }
        updateGMERStatus(`Scanning... ${Math.round(progress)}%`);
    }, 500);
}

function completeScan(scanType) {
    simulationState.gmer.scanRunning = false;
    simulationState.gmer.scanComplete = true;
    
    const scanResults = {
        'quick': {
            threatsFound: 2,
            items: [
                'Suspicious registry entry: HKLM\\SOFTWARE\\Hidden\\Key',
                'Unknown process: malware.exe (PID: 2847)'
            ]
        },
        'full': {
            threatsFound: 4,
            items: [
                'Rootkit driver: C:\\Temp\\.hidden\\rootkit.sys',
                'Modified system file: C:\\Windows\\System32\\drivers\\etc\\hosts',
                'Suspicious registry entry: HKLM\\SOFTWARE\\Hidden\\Key',
                'Hidden process: backdoor.exe (PID: 3421)'
            ]
        },
        'custom': {
            threatsFound: 1,
            items: [
                'Custom scan detected: Suspicious network activity'
            ]
        }
    };

    const result = scanResults[scanType];
    simulationState.gmer.detectedItems = result.items;
    
    updateGMERStatus(`Scan complete - ${result.threatsFound} threats found`);
    updateRootkitTab(result);
    
    showNotification(`${scanType.charAt(0).toUpperCase() + scanType.slice(1)} scan completed - ${result.threatsFound} threats detected!`, 
                    result.threatsFound > 0 ? 'warning' : 'success');
}

function updateRootkitTab(result) {
    const rootkitContainer = document.getElementById('gmer-rootkit-results');
    if (!rootkitContainer) return;

    if (result.threatsFound === 0) {
        rootkitContainer.innerHTML = `
            <div class="alert alert-success">
                <i class="fas fa-check-circle me-2"></i>
                No threats detected. System appears clean.
            </div>
        `;
        return;
    }

    rootkitContainer.innerHTML = `
        <div class="alert alert-danger">
            <i class="fas fa-exclamation-triangle me-2"></i>
            <strong>Warning:</strong> ${result.threatsFound} potential threats detected
        </div>
        <div class="threat-list">
            ${result.items.map((item, index) => `
                <div class="threat-item" style="
                    padding: 12px;
                    margin-bottom: 10px;
                    background: #f8d7da;
                    border: 1px solid #f5c6cb;
                    border-radius: 5px;
                    border-left: 4px solid #dc3545;
                ">
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <strong>Threat ${index + 1}:</strong>
                            <div class="threat-description">${item}</div>
                        </div>
                        <div>
                            <button class="btn btn-sm btn-outline-danger" onclick="gmerAction('delete', ${index})" title="Delete threat">
                                <i class="fas fa-trash"></i>
                            </button>
                            <button class="btn btn-sm btn-outline-warning ms-1" onclick="gmerAction('disable', ${index})" title="Disable threat">
                                <i class="fas fa-ban"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function updateGMERStatus(status) {
    const statusElement = document.querySelector('#gmer-system-info table tr:last-child td:last-child span');
    if (statusElement) {
        statusElement.textContent = status;
        
        // Update badge class based on status
        statusElement.className = 'badge ';
        if (status.includes('threats found')) {
            statusElement.className += 'bg-danger';
        } else if (status.includes('Scanning')) {
            statusElement.className += 'bg-warning';
        } else if (status === 'Ready') {
            statusElement.className += 'bg-secondary';
        } else {
            statusElement.className += 'bg-success';
        }
    }
}

function gmerAction(action, threatIndex) {
    if (!simulationState.gmer.detectedItems[threatIndex]) {
        showNotification('Invalid threat index', 'error');
        return;
    }

    const threat = simulationState.gmer.detectedItems[threatIndex];
    
    if (action === 'delete') {
        if (confirm(`Are you sure you want to delete this threat?\n\n${threat}\n\nThis action cannot be undone.`)) {
            // Simulate deletion
            simulationState.gmer.detectedItems.splice(threatIndex, 1);
            showNotification('Threat deleted successfully', 'success');
            
            // Update display
            updateRootkitTab({
                threatsFound: simulationState.gmer.detectedItems.length,
                items: simulationState.gmer.detectedItems
            });
            
            updateGMERStatus(simulationState.gmer.detectedItems.length > 0 ? 
                `${simulationState.gmer.detectedItems.length} threats remaining` : 
                'System clean');
        }
    } else if (action === 'disable') {
        if (confirm(`Disable this threat?\n\n${threat}\n\nThe threat will be quarantined but not deleted.`)) {
            showNotification('Threat disabled and quarantined', 'warning');
            
            // Mark as disabled (in a real scenario, this would quarantine)
            const threatElement = document.querySelector(`.threat-item:nth-child(${threatIndex + 1})`);
            if (threatElement) {
                threatElement.style.opacity = '0.6';
                threatElement.querySelector('.threat-description').innerHTML += ' <span class="badge bg-secondary">Disabled</span>';
                
                // Disable action buttons
                const buttons = threatElement.querySelectorAll('button');
                buttons.forEach(btn => btn.disabled = true);
            }
        }
    }
}

// Utility function for notifications (defined in main.js but might not be loaded)
function showNotification(message, type = 'info', duration = 3000) {
    // Create notification if main.js notification system not available
    if (typeof window.showNotification === 'undefined') {
        const notification = document.createElement('div');
        notification.className = `alert alert-${type} position-fixed`;
        notification.style.cssText = `
            top: 20px;
            right: 20px;
            z-index: 9999;
            min-width: 300px;
            animation: slideInRight 0.3s ease-out;
        `;
        
        notification.innerHTML = `
            <div class="d-flex align-items-center">
                <span>${message}</span>
                <button type="button" class="btn-close ms-auto" onclick="this.parentElement.parentElement.remove()"></button>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, duration);
    } else {
        window.showNotification(message, type, duration);
    }
}

// Export functions for external use
window.simulateCommand = simulateCommand;
window.clearTerminal = clearTerminal;
window.gmerScan = gmerScan;
window.gmerAction = gmerAction;
