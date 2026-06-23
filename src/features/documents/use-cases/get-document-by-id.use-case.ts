import { IDocument } from '../document.model'
import { DocumentRepository } from '../document.repository'

export class GetDocumentByIdUseCase {
  static async execute(userId: string, docId: string): Promise<IDocument | null> {
    return await DocumentRepository.findByIdAndUserWithFolder(docId, userId)
  }
}
