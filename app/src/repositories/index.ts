import { PinjamPeerRepository } from "@/repositories/interfaces";
import { LocalStorageRepository } from "@/repositories/local/localRepository";

let singletonRepo: PinjamPeerRepository | null = null;

export function getRepository(): PinjamPeerRepository {
  if (!singletonRepo) {
    // Future: switch on process.env.NEXT_PUBLIC_DATA_PROVIDER === "firebase"
    singletonRepo = new LocalStorageRepository();
  }
  return singletonRepo;
}
