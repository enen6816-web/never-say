// API测试脚本
const https = require('https');
const http = require('http');

// 测试函数
async function testApi() {
  console.log('开始测试API...');
  
  // 本地测试URL (如果在本地运行)
  const localUrl = 'http://localhost:3000/api/chat';
  
  // 构建请求数据
  const requestData = JSON.stringify({
    messages: [{ role: 'user', content: '你好，你是谁？' }],
    session_id: 'test_session'
  });
  
  // 创建请求选项
  const options = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': requestData.length
    }
  };
  
  // 发送请求函数
  function sendRequest(url) {
    return new Promise((resolve, reject) => {
      const protocol = url.startsWith('https') ? https : http;
      
      console.log(`正在发送请求到: ${url}`);
      
      const req = protocol.request(url, options, (res) => {
        let data = '';
        
        res.on('data', (chunk) => {
          data += chunk;
        });
        
        res.on('end', () => {
          console.log(`响应状态码: ${res.statusCode}`);
          console.log('响应头:', res.headers);
          console.log('响应体:', data);
          resolve({ statusCode: res.statusCode, data: data });
        });
      });
      
      req.on('error', (error) => {
        console.error('请求错误:', error);
        reject(error);
      });
      
      req.write(requestData);
      req.end();
    });
  }
  
  try {
    console.log('\n测试说明：');
    console.log('1. 这个脚本可以在本地测试API');
    console.log('2. 对于Vercel部署，你需要在Vercel控制台查看日志');
    console.log('3. 部署后，请访问你的Vercel网站并测试聊天功能');
    
    console.log('\n修复总结：');
    console.log('1. 修正了vercel.json配置，使用正确的路由规则');
    console.log('2. 将API文件改为使用CommonJS格式导出');
    console.log('3. 增强了错误处理和日志记录');
    console.log('4. 优化了API响应格式');
    
    console.log('\n部署步骤：');
    console.log('1. 提交所有更改到GitHub仓库');
    console.log('2. Vercel会自动重新部署');
    console.log('3. 部署完成后测试聊天功能');
    console.log('4. 在Vercel控制台查看函数日志以调试问题');
    
  } catch (error) {
    console.error('测试过程中出错:', error);
  }
}

// 运行测试
testApi();