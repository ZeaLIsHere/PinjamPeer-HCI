import { PinjamPeerRepository } from "@/repositories/interfaces";
import { LocalStorageRepository } from "@/repositories/local/localRepository";

let singletonRepo: PinjamPeerRepository | null = null;

export function getRepository(): PinjamPeerRepository {
  if (!singletonRepo) {
    singletonRepo = new LocalStorageRepository();
  }
  return singletonRepo;
}
