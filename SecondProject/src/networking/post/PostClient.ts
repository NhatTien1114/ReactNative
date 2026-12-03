import { Post } from "../../model/Post";
import { ApiClient } from "../ApiClient";

export class PostClient extends ApiClient {

    async fetchPost(): Promise<Post[]> {
        let response = await this.axiosInstance.get<Post[]>("/posts");
        if (response.status === 200) {
            return response.data;
        } else {
            throw new Error(`Failed to fetch posts: ${response.status}`);
        }
    }
}