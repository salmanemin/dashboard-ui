export type UserStatus = "Active" | "Inactive";
export type OrderStatus = "Paid" | "Pending" | "Processing" | "Delivered" | "Cancelled";
export type ProductStatus = "Active" | "Low stock" | "Archived";

export interface UserRecord {
  id: string; name: string; email: string; initials: string; role: string;
  status: UserStatus; joined: string; location: string; orders: number; spent: number;
}
export interface OrderRecord {
  id: string; customer: string; email: string; product: string; date: string;
  amount: number; status: OrderStatus; initials: string;
}
export interface ProductRecord {
  id: string; name: string; category: string; price: number; stock: number;
  status: ProductStatus; sku: string;
}
export interface MessageRecord {
  id: string; sender: string; initials: string; subject: string; preview: string;
  body: string; time: string; unread: boolean;
}

export const users: UserRecord[] = [
  { id:"USR-1048", name:"Maya Chen", email:"maya.chen@northstar.studio", initials:"MC", role:"Customer", status:"Active", joined:"2024-08-12", location:"Portland, OR", orders:12, spent:1840.50 },
  { id:"USR-1047", name:"Elliot Brooks", email:"elliot.b@hey.com", initials:"EB", role:"Customer", status:"Active", joined:"2024-08-11", location:"Brooklyn, NY", orders:8, spent:922.00 },
  { id:"USR-1046", name:"Nina Patel", email:"nina.patel@icloud.com", initials:"NP", role:"Admin", status:"Active", joined:"2024-08-10", location:"Austin, TX", orders:21, spent:3265.25 },
  { id:"USR-1045", name:"Theo Martin", email:"theo.martin@mail.com", initials:"TM", role:"Customer", status:"Inactive", joined:"2024-08-09", location:"Chicago, IL", orders:3, spent:267.80 },
  { id:"USR-1044", name:"Amara Okafor", email:"amara.o@hey.com", initials:"AO", role:"Customer", status:"Active", joined:"2024-08-08", location:"Seattle, WA", orders:16, spent:2115.75 },
  { id:"USR-1043", name:"Jonah Kim", email:"jonah.kim@northstar.studio", initials:"JK", role:"Customer", status:"Active", joined:"2024-08-07", location:"San Francisco, CA", orders:6, spent:704.20 },
  { id:"USR-1042", name:"Sofia Laurent", email:"sofia.l@hey.com", initials:"SL", role:"Customer", status:"Inactive", joined:"2024-08-06", location:"Denver, CO", orders:2, spent:168.00 },
  { id:"USR-1041", name:"Ravi Shah", email:"ravi.shah@mail.com", initials:"RS", role:"Customer", status:"Active", joined:"2024-08-05", location:"Boston, MA", orders:9, spent:1388.40 },
  { id:"USR-1040", name:"Clara Jensen", email:"clara.j@icloud.com", initials:"CJ", role:"Customer", status:"Active", joined:"2024-08-03", location:"Minneapolis, MN", orders:4, spent:436.30 },
  { id:"USR-1039", name:"Owen Price", email:"owen.p@hey.com", initials:"OP", role:"Customer", status:"Active", joined:"2024-08-01", location:"Nashville, TN", orders:11, spent:1552.10 },
  { id:"USR-1038", name:"Zara Wilson", email:"zara.w@mail.com", initials:"ZW", role:"Customer", status:"Active", joined:"2024-07-29", location:"Los Angeles, CA", orders:7, spent:818.65 },
  { id:"USR-1037", name:"Felix Turner", email:"felix.t@icloud.com", initials:"FT", role:"Customer", status:"Inactive", joined:"2024-07-25", location:"Philadelphia, PA", orders:1, spent:92.00 },
];

export const orders: OrderRecord[] = [
  { id:"ORD-8791", customer:"Maya Chen", email:"maya.chen@northstar.studio", initials:"MC", product:"Studio headphones", date:"Aug 14, 2024", amount:289, status:"Paid" },
  { id:"ORD-8790", customer:"Elliot Brooks", email:"elliot.b@hey.com", initials:"EB", product:"Desk lamp / Graphite", date:"Aug 14, 2024", amount:148, status:"Processing" },
  { id:"ORD-8789", customer:"Nina Patel", email:"nina.patel@icloud.com", initials:"NP", product:"Field notebook set", date:"Aug 13, 2024", amount:42, status:"Pending" },
  { id:"ORD-8788", customer:"Amara Okafor", email:"amara.o@hey.com", initials:"AO", product:"Studio headphones", date:"Aug 13, 2024", amount:289, status:"Delivered" },
  { id:"ORD-8787", customer:"Jonah Kim", email:"jonah.kim@northstar.studio", initials:"JK", product:"Canvas tote / Moss", date:"Aug 12, 2024", amount:36, status:"Paid" },
  { id:"ORD-8786", customer:"Ravi Shah", email:"ravi.shah@mail.com", initials:"RS", product:"Desk lamp / Graphite", date:"Aug 12, 2024", amount:148, status:"Cancelled" },
  { id:"ORD-8785", customer:"Clara Jensen", email:"clara.j@icloud.com", initials:"CJ", product:"Travel mug / Clay", date:"Aug 11, 2024", amount:54, status:"Delivered" },
  { id:"ORD-8784", customer:"Owen Price", email:"owen.p@hey.com", initials:"OP", product:"Field notebook set", date:"Aug 11, 2024", amount:42, status:"Paid" },
  { id:"ORD-8783", customer:"Zara Wilson", email:"zara.w@mail.com", initials:"ZW", product:"Studio headphones", date:"Aug 10, 2024", amount:289, status:"Processing" },
  { id:"ORD-8782", customer:"Sofia Laurent", email:"sofia.l@hey.com", initials:"SL", product:"Canvas tote / Moss", date:"Aug 10, 2024", amount:36, status:"Pending" },
];

export const products: ProductRecord[] = [
  { id:"PRD-001", name:"Studio headphones", category:"Audio", price:289, stock:42, status:"Active", sku:"AUD-HDP-01" },
  { id:"PRD-002", name:"Desk lamp / Graphite", category:"Workspace", price:148, stock:18, status:"Active", sku:"WRK-LMP-02" },
  { id:"PRD-003", name:"Field notebook set", category:"Stationery", price:42, stock:7, status:"Low stock", sku:"STA-NBK-03" },
  { id:"PRD-004", name:"Canvas tote / Moss", category:"Accessories", price:36, stock:64, status:"Active", sku:"ACC-TOT-04" },
  { id:"PRD-005", name:"Travel mug / Clay", category:"Accessories", price:54, stock:0, status:"Archived", sku:"ACC-MUG-05" },
  { id:"PRD-006", name:"Wireless keyboard", category:"Workspace", price:126, stock:23, status:"Active", sku:"WRK-KBD-06" },
];

export const messages: MessageRecord[] = [
  { id:"MSG-201", sender:"Maya Chen", initials:"MC", subject:"Question about my order", preview:"Hi there, I placed an order yesterday and wanted to check...", body:"Hi there,\n\nI placed an order yesterday for the Studio headphones and wanted to check whether it will arrive before Friday. I’m traveling over the weekend and would love to bring them along.\n\nThanks so much,\nMaya", time:"10:42 AM", unread:true },
  { id:"MSG-200", sender:"Elliot Brooks", initials:"EB", subject:"Return request — ORD-8781", preview:"The lamp arrived in good shape, but the color is a little...", body:"Hello,\n\nThe lamp arrived in good shape, but the color is a little different from what I expected. Could you let me know how to start a return?\n\nBest,\nElliot", time:"Yesterday", unread:true },
  { id:"MSG-199", sender:"Amara Okafor", initials:"AO", subject:"Loving the new collection", preview:"Just wanted to say the notebook set is beautiful...", body:"Just wanted to say the notebook set is beautiful. The paper quality is lovely and the packaging felt thoughtful. I’ll be back for more.", time:"Yesterday", unread:false },
  { id:"MSG-198", sender:"Jonah Kim", initials:"JK", subject:"Shipping address update", preview:"Can I update the delivery address on my recent...", body:"Can I update the delivery address on my recent order? I moved offices this week and would like it sent to the new location.", time:"Aug 12", unread:false },
  { id:"MSG-197", sender:"Sofia Laurent", initials:"SL", subject:"Wholesale inquiry", preview:"Our small shop is interested in carrying a few...", body:"Our small shop is interested in carrying a few products from the collection. Do you offer wholesale pricing for independent retailers?", time:"Aug 11", unread:false },
];

export const revenueData = [
  { label:"Jan 01", revenue:32600, previous:27900 }, { label:"Jan 05", revenue:34800, previous:29200 },
  { label:"Jan 09", revenue:31400, previous:30500 }, { label:"Jan 13", revenue:38100, previous:31800 },
  { label:"Jan 17", revenue:36200, previous:30100 }, { label:"Jan 21", revenue:41900, previous:33200 },
  { label:"Jan 25", revenue:39700, previous:34700 }, { label:"Jan 29", revenue:46800, previous:36100 },
  { label:"Feb 02", revenue:44300, previous:34900 }, { label:"Feb 06", revenue:51200, previous:37700 },
  { label:"Feb 10", revenue:48700, previous:39600 }, { label:"Feb 14", revenue:56840, previous:41800 },
];
export const salesData = [
  { day:"Mon", sales:42 }, { day:"Tue", sales:58 }, { day:"Wed", sales:49 },
  { day:"Thu", sales:76 }, { day:"Fri", sales:64 }, { day:"Sat", sales:91 }, { day:"Sun", sales:68 },
];
export const trafficData = [
  { name:"Direct", value:38, color:"#c66748" }, { name:"Organic search", value:29, color:"#4f8b76" },
  { name:"Social", value:21, color:"#d5a84c" }, { name:"Referral", value:12, color:"#7188a4" },
];
export const activities = [
  { name:"Maya Chen", action:"placed an order for Studio headphones", time:"12 minutes ago", state:"Paid" },
  { name:"Inventory alert", action:"Field notebook set is running low", time:"48 minutes ago", state:"Attention" },
  { name:"Elliot Brooks", action:"created a customer account", time:"2 hours ago", state:"New" },
  { name:"Order ORD-8788", action:"was marked as delivered", time:"3 hours ago", state:"Complete" },
];
