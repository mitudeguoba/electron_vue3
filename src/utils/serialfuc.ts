import { SerialPortFormat } from '../types/types'
import {SerialPort} from 'serialport';
// 搜索串口
export async function searchSerialPort():Promise<string[]> {
    try {
        const ports = await SerialPort.list()
        return ports.map(port => port.path)
    } catch (error) {
        console.log('搜索串口失败:', error)
        return []
    }   
}

// 打开串口
export async function openSerialPort(port: SerialPortFormat):Promise<SerialPort | null> {
    try {
        const serialPort = new SerialPort(port)
        return new Promise((resolve, reject) => {
        serialPort.open((err) => {
            if (err) {
            console.error(`打开串口 ${port.path} 失败:`, err);
            resolve(null);
            } else {
            console.log(`串口 ${port.path} 已成功打开`);
            resolve(serialPort);
            }
        });
        });
    }catch (error) {
    console.error('创建串口实例失败:', error);
    return null;
  }
}

