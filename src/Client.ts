import { Client,RPCClientOptions } from "discord-rpc";
import { clientID } from '../config.json';
import { Manager } from './Manager';
import { Status } from "./types/types";
import { interval,data } from '../config.json';
import { Presence } from "discord.js";
const manager = new Manager();

export class RPC extends Client {

    clientID:string;
    
    constructor(options:RPCClientOptions){
        super(options);
        this.clientID = clientID;
    }

    async Generator(){
        const status:any[] = [];
        const keys:string[] = Object.keys(data);

        
        for(var key of keys){
            if(data[key] != null){
                switch(key){
                    case "instagram":
                        status.push(await manager.Instagram());
                        break;
                    case "github":
                        status.push(await manager.Github());
                        break;
                    case "twitter":
                        status.push(await manager.Twitter());
                        break;
                    case "facebook":
                        status.push(await manager.Facebook());
                        break;
                    case "line":
                        status.push(await manager.line());
                        break;
                    case "google chrome":
                        status.push(await manager.google () chrome ());
                        break;
                    case "Wechat":
                        status.push(await manager.Wechat());
                        break;
                    case "Qqapp":
                        status.push(await manager.Qqapp());
                        break;
                    case "Messenger":
                        status.push(await manager.Messenger());
                        break;
                    case "Telegrem":
                        status.push(await manager.Telegrem());
                        break;
                    case "Snapchat":
                        status.push(await manager.Sanpchat());
                         break;
                                    
                                CODE BY ESKEWELTEAM
                                    ARMESKEWEL
                                

                }
            }
        }
        

        if(status.length == 0) console.error("../config.json ERROR!");
        this.setActivity(status[0]);

        let i:number = 1;
        setInterval(() => {
            if(i == status.length) i = 0;
            this.setActivity(status[i]);
            i++;
        }, interval * 1000);

    }

    async Run() {
        this.login({clientId: this.clientID}).then(() => console.log("Ready!")).catch((e) => console.error(e));
        this.Generator();
    }
}