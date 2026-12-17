import { Order } from "../entities/OrderEntity";
import { IUseCase, IValidator, IOrderRepository} from "../interfaces";

export class ValidateOrderuseCase implements IUseCase<Order, boolean>{
    constructor(
        protected repository: IOrderRepository,
        protected validator: IValidator<Order, boolean>,
    ){}

    async execute(order: Order): Promise<boolean>{
        const isValid = await this.validator.validate(order);
        if(!isValid){
            return false;
        }else{
            await this.repository.update(order);
            return true;
        }
    }
}