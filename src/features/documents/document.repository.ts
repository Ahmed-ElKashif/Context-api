import { DocumentModel, IDocument } from './document.model'

export class DocumentRepository {
  static async findByIdAndUser(docId: string, userId: string): Promise<IDocument | null> {
    return DocumentModel.findOne({ _id: docId, user: userId })
  }

  static async findByIdAndUserWithFolder(docId: string, userId: string): Promise<IDocument | null> {
    return DocumentModel.findOne({ _id: docId, user: userId }).populate('folder', 'name')
  }

  static async findByFilter(filter: any, sort?: any, skip?: number, limit?: number, select?: string): Promise<IDocument[]> {
    let query = DocumentModel.find(filter)
    if (sort) query = query.sort(sort)
    if (skip !== undefined) query = query.skip(skip)
    if (limit !== undefined) query = query.limit(limit)
    if (select) query = query.select(select)
    return query.lean()
  }

  static async countByFilter(filter: any): Promise<number> {
    return DocumentModel.countDocuments(filter)
  }

  static async searchText(searchQuery: any, sort?: any, skip?: number, limit?: number, select?: string): Promise<IDocument[]> {
    let query = DocumentModel.find(searchQuery, { score: { $meta: 'textScore' } })
    if (sort) query = query.sort(sort)
    if (skip !== undefined) query = query.skip(skip)
    if (limit !== undefined) query = query.limit(limit)
    if (select) query = query.select(select)
    return query.lean()
  }

  static async create(data: Partial<IDocument>): Promise<IDocument> {
    const doc = new DocumentModel(data)
    await doc.save()
    return doc
  }

  static async insertMany(data: Partial<IDocument>[]): Promise<any[]> {
    return DocumentModel.insertMany(data)
  }

  static async updateById(docId: string, updateData: any): Promise<IDocument | null> {
    return DocumentModel.findByIdAndUpdate(docId, updateData, { returnDocument: 'after' })
  }

  static async deleteById(docId: string): Promise<void> {
    await DocumentModel.findByIdAndDelete(docId)
  }

  static async updateByIdAndUser(docId: string, userId: string, updateData: any): Promise<IDocument | null> {
    return DocumentModel.findOneAndUpdate({ _id: docId, user: userId }, updateData, { returnDocument: 'after' })
  }

  static async deleteByIdAndUser(docId: string, userId: string): Promise<any> {
    return DocumentModel.findOneAndDelete({ _id: docId, user: userId })
  }

  static async deleteMany(filter: any, options?: any): Promise<any> {
    return DocumentModel.deleteMany(filter, options)
  }

  static async bulkWrite(ops: any[]): Promise<any> {
    return DocumentModel.bulkWrite(ops)
  }
}
